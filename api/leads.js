const { initializeApp, getApps, cert } = require('firebase-admin/app');
const { getFirestore, Timestamp } = require('firebase-admin/firestore');
const crypto = require('crypto');
const ExcelJS = require('exceljs');
module.exports = async (req,res) => {
 res.setHeader('Cache-Control','no-store');
 let db;
 try {
 const credentials=process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
 if(!credentials) return res.status(503).json({error:'Signup storage is not connected yet. Please try again shortly.'});
 if(!getApps().length) initializeApp({credential:cert(JSON.parse(credentials)),projectId:'get-called-to-code'});
 db=getFirestore();
 }catch(e){console.error('Firestore configuration failed');return res.status(503).json({error:'Signup storage is not connected yet. Please try again shortly.'});}
 try {
 const ip=req.headers['x-forwarded-for']?.split(',')[0] || 'unknown';
 const key='rate:'+crypto.createHash('sha256').update(ip).digest('hex')+':'+Math.floor(Date.now()/60000);
 const rateRef=db.collection('signupRateLimits').doc(key);
 const count=await db.runTransaction(async tx=>{const snap=await tx.get(rateRef);const next=(snap.exists?snap.data().count:0)+1;tx.set(rateRef,{count:next,expiresAt:Timestamp.fromMillis(Date.now()+120000)});return next});
 if(count>20) return res.status(429).json({error:'Please wait a minute and try again.'});
 if(req.method==='POST') {
 const {name,email,phone,website}=req.body || {};
 if(website) return res.status(400).json({error:'Invalid submission.'});
 if(typeof name!=='string'||!name.trim()||name.length>120||typeof email!=='string'||email.length>254||!/^\S+@\S+\.\S+$/.test(email)||typeof phone!=='string'||!/^[+()\d\s.-]{7,30}$/.test(phone)) return res.status(400).json({error:'Please enter your name, valid email, phone number.'});
 await db.collection('signups').add({id:crypto.randomUUID(),name:name.trim(),email:email.trim().toLowerCase(),phone:phone.trim(),createdAt:new Date().toISOString(),consent:false});
 return res.status(201).json({redirect:'https://base44.affcon.io/?subid=called-to-code'});
 }
 if(req.method!=='GET') return res.status(405).end();
 const supplied=req.headers.authorization || '';
 const expected='Bearer '+(process.env.MANAGER_PASSWORD || '28');
 const hash=v=>crypto.createHash('sha256').update(v).digest();
 if(!crypto.timingSafeEqual(hash(supplied),hash(expected))) return res.status(401).json({error:'Incorrect password.'});
 const snapshot=await db.collection('signups').orderBy('createdAt','desc').get();
 const leads=snapshot.docs.map(doc=>({...doc.data(),id:doc.id}));
 if(req.query.download==='xlsx') {
 const book=new ExcelJS.Workbook(); const sheet=book.addWorksheet('Signups');
 sheet.columns=[{header:'Name',key:'name',width:25},{header:'Email',key:'email',width:38},{header:'Phone',key:'phone',width:24},{header:'Signed up (UTC)',key:'createdAt',width:28},{header:'Consent',key:'consent',width:12}];
 leads.forEach(v=>sheet.addRow({...v,consent:v.consent?'Yes':'No'})); sheet.getRow(1).font={bold:true}; sheet.views=[{state:'frozen',ySplit:1}];
 res.setHeader('Content-Type','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');res.setHeader('Content-Disposition','attachment; filename="called-to-code-signups.xlsx"');return res.send(Buffer.from(await book.xlsx.writeBuffer()));
 }
 return res.json({leads});
 }catch(e){console.error('Lead storage request failed');return res.status(503).json({error:'Unable to save or load signups. Please try again.'});}
};
