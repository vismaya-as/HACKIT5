import { Router } from 'express';
import { randomBytes } from 'node:crypto';
import { pool } from '../config/db.js';
const router=Router();
const clean=s=>typeof s==='string'?s.trim():'';
const validEmail=s=>/^\S+@\S+\.\S+$/.test(s);
router.post('/',async(req,res)=>{
 const body=req.body||{};const teamName=clean(body.teamName),leaderName=clean(body.leaderName),email=clean(body.email),phone=clean(body.phone),college=clean(body.college),domain=clean(body.domain||'');const members=body.members;
 if(!teamName||!leaderName||!email||!phone||!college||!Array.isArray(members)||members.length<1)return res.status(400).json({error:'Complete all required team and leader fields.'});
 if(teamName.length>120||leaderName.length>120||college.length>180||domain.length>150||!validEmail(email)||!/^\+?[\d\s()-]{8,20}$/.test(phone))return res.status(400).json({error:'Some registration details are invalid. Check the fields and try again.'});
 const configuredLimit=Number(process.env.TEAM_MEMBER_LIMIT||0);
 if(configuredLimit>0&&members.length>configuredLimit)return res.status(400).json({error:`The configured team limit is ${configuredLimit} members.`});
 for(const m of members){if(!clean(m?.name)||!validEmail(clean(m?.email))||!clean(m?.department)||clean(m.name).length>120||clean(m.department).length>120)return res.status(400).json({error:'Every team member needs a name, valid email and department.'})}
 const reference=`H5-${new Date().getFullYear()}-${randomBytes(4).toString('hex').toUpperCase()}`;const connection=await pool.getConnection();
 try{await connection.beginTransaction();const [result]=await connection.execute('INSERT INTO registrations (reference, team_name, leader_name, email, phone, college, domain) VALUES (?, ?, ?, ?, ?, ?, ?)',[reference,teamName,leaderName,email,phone,college,domain||null]);for(const m of members){await connection.execute('INSERT INTO team_members (registration_id, name, email, department) VALUES (?, ?, ?, ?)',[result.insertId,clean(m.name),clean(m.email),clean(m.department)])}await connection.commit();return res.status(201).json({reference,teamName,leaderName,email,phone,college,members,status:'Registration received'});
 }catch(err){await connection.rollback();if(err.code==='ER_DUP_ENTRY')return res.status(409).json({error:'A duplicate registration was detected. Please try again.'});console.error(err);return res.status(500).json({error:'Registration could not be saved. Confirm the database setup and try again.'})}finally{connection.release()}
});
export default router;
