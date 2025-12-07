import CryptoJS from "crypto-js";


export const Encryption= (Value,secretKey=process.env.ENCRYPTION_KEY)=>{
 return CryptoJS.AES.encrypt(Value,secretKey).toString();
}


export const decryption=(Value,secretKey=process.env.ENCRYPTION_KEY)=>{
  return CryptoJS.AES.decrypt(Value,secretKey).toString(CryptoJS.enc.Utf8);
}