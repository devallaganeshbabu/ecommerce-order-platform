const crypto=require("crypto");const {users}=require("./data");
const SECRET=process.env.JWT_SECRET||"dev-secret";
function b64(o){return Buffer.from(JSON.stringify(o)).toString("base64url");}
function sign(user){const h=b64({alg:"HS256",typ:"JWT"});const p=b64({sub:user.email,role:user.role,name:user.name,exp:Math.floor(Date.now()/1000)+3600});const s=crypto.createHmac("sha256",SECRET).update(h+"."+p).digest("base64url");return h+"."+p+"."+s;}
function verify(token){try{const[h,p,s]=token.split(".");const exp=crypto.createHmac("sha256",SECRET).update(h+"."+p).digest("base64url");if(s!==exp)return null;const payload=JSON.parse(Buffer.from(p,"base64url").toString());if(payload.exp<Math.floor(Date.now()/1000))return null;return payload;}catch{return null;}}
function login(email,password){const u=users.find(x=>x.email===email&&x.password===password);return u?{token:sign(u),role:u.role,name:u.name}:null;}
const PERMISSIONS={ADMIN:["products:write","orders:read","orders:write","dashboard"],MANAGER:["orders:read","orders:write","dashboard"],CUSTOMER:["orders:read"]};
function can(role,perm){return (PERMISSIONS[role]||[]).includes(perm);}
module.exports={login,verify,can,PERMISSIONS};
