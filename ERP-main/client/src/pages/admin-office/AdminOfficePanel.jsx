import { useState } from 'react';
import { AdminOfficeWorkspace } from './AdminOfficePages';
import * as sample from '../../data/adminOffice';
import { Toast } from '../../components/panel/Shared';

export default function AdminOfficePanel({page}){
 const[leads,setLeads]=useState(sample.leads);const[students]=useState(sample.students);const[documents,setDocuments]=useState(sample.documents);const[issues,setIssues]=useState(sample.issues);const[tasks,setTasks]=useState(sample.tasks);const[notices,setNotices]=useState(sample.notices);const[toast,setToast]=useState('');
 return <><AdminOfficeWorkspace page={page} leads={leads} setLeads={setLeads} students={students} documents={documents} setDocuments={setDocuments} issues={issues} setIssues={setIssues} tasks={tasks} setTasks={setTasks} notices={notices} setNotices={setNotices} onToast={setToast}/><Toast message={toast} onClose={()=>setToast('')}/></>;
}
