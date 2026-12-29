"use strict";
/* UniMate — real DSA implementations (also exported for Node tests) */
/* Theme choice: a saved light/dark choice wins; first visit follows the system. */
function resolveTheme(saved,prefersDark){return saved==="light"||saved==="dark"?saved:(prefersDark?"dark":"light")}
const KB_SEED=[
["fees","Fees & Finance","When are semester fees due?","Semester fees are usually due in the first two weeks of the semester. Check your student portal / fee challan for the exact last date, and pay before it to avoid a late fee. Fees office: Admin Block.",["fee","fees","challan","jama","payment","paisa","semester fee"],98],
["fee-installment","Fees & Finance","Can I pay fees in installments?","Yes, in genuine cases you can apply for installments. Write an application to your HOD with the reason, get it approved, then submit it to the fees office.",["installment","qist","qiston","part payment"],61],
["scholarship","Fees & Finance","How do I apply for a scholarship?","Merit and need-based scholarships are announced on the university notice board and website each semester. Attach your result card, CNIC copy and income certificate and submit to the Student Affairs office before the deadline.",["scholarship","wazifa","merit","need based","ehsaas"],74],
["admission","Admissions","How can I get admission?","Admissions open before each academic session. Apply online on the university website, upload your documents, and wait for the merit list. Bring original documents for verification when your name appears.",["admission","apply","dakhla","merit list","enroll"],95],
["documents","Admissions","Which documents are needed for admission?","Matric and Intermediate result cards/certificates, CNIC or B-Form, domicile, character certificate and recent photographs. Keep attested copies ready.",["documents","dastavezat","certificate","cnic","domicile"],70],
["eligibility","Admissions","What is the eligibility for BS programs?","Generally at least 45% marks in Intermediate (or equivalent) for most BS programs. Some programs may require specific subjects — check the admission advertisement.",["eligibility","marks","percentage","intermediate","fsc"],55],
["timetable","Academics","Where can I see my class timetable?","Your timetable is displayed on your department notice board and shared by your class CR / department office. Ask your CR for the latest version if classes shift.",["timetable","time table","class timing","schedule","class kab"],92],
["semester","Academics","When does the semester start/end?","The academic calendar is issued by the Registrar office each year with semester start, mid/final exams and holidays. Your department office can give you the current calendar.",["semester","calendar","session","classes start"],58],
["attendance","Academics","How much attendance is required?","You generally need at least 75% attendance in each course to sit in the final exam. Check your attendance with your course teacher regularly.",["attendance","hazri","75","present"],77],
["exam","Exams & Results","When are exams held?","Mid-term exams are usually held in the 8th–9th week and final exams at the end of the semester. The date sheet is issued by the Examination office about two weeks before finals.",["exam","date sheet","mid","final","paper kab"],90],
["result","Exams & Results","How can I check my result?","Results are announced through your department and the student portal. For a detailed marks certificate (DMC), apply at the Examination office.",["result","marks","gpa","cgpa","dmc","natija"],88],
["rechecking","Exams & Results","Can I apply for paper rechecking?","Yes. Apply at the Examination office within the announced deadline with the rechecking fee challan. Only totalling and unmarked questions are checked.",["rechecking","recheck","paper check"],44],
["library","Library","What are library timings?","The central library is generally open on working days during university hours. Bring your student card to borrow books; issued books must be returned by the due date.",["library","book","kitab","issue","borrow"],66],
["library-card","Library","How do I get a library card?","Fill the library membership form, attach a photograph and a copy of your student card, and submit it at the library counter.",["library card","membership"],40],
["hostel","Hostel & Transport","How do I apply for hostel?","Hostel seats are limited and allotted on merit/distance. Submit the hostel application form to the hostel warden office at the start of the semester.",["hostel","room","rehna","accommodation"],72],
["transport","Hostel & Transport","Is university transport available?","University buses run on fixed routes in Layyah city and nearby areas. Get your route pass from the transport office at the start of the semester.",["transport","bus","route","pass","safar"],69],
["id-card","Student Services","How do I get my student ID card?","After admission confirmation, your department forwards your data and the ID card is issued from the Admin office. For a lost card, submit an application with the duplicate fee challan.",["id card","student card","card gum","duplicate"],63],
["bonafide","Student Services","How do I get a bonafide certificate?","Write an application to your HOD, get it signed, and submit it to your department office. It is usually ready within two working days.",["bonafide","certificate","letter"],52],
["transcript","Student Services","How do I get my transcript/degree?","After completing your degree and clearing all dues, apply at the Examination office with your clearance form. The degree is issued after verification.",["transcript","degree","sanad"],57],
["leave","Student Services","How do I apply for leave?","Submit a leave application to your HOD through your class teacher before the leave. For medical leave, attach a medical certificate.",["leave","chutti","application","medical"],49],
["wifi","IT & Facilities","How do I connect to university Wi-Fi?","Connect to the campus Wi-Fi network and log in with the credentials issued by the IT office. If it fails, visit the IT helpdesk in the Admin Block.",["wifi","internet","network","password"],71],
["computer-lab","IT & Facilities","Where are computer labs?","Computer labs are in the CS/IT department building. Lab timings follow your class timetable; open-access hours are posted on the lab door.",["computer lab","lab","pc"],47],
["canteen","IT & Facilities","Where is the canteen?","The university canteen is near the main academic block and is open during university hours.",["canteen","food","khana","chai"],45],
["sports","Student Life","How can I join sports/societies?","Sports trials and society registrations are announced by the Directorate of Student Affairs at the start of each semester. Watch the notice board.",["sports","society","cricket","team","club"],43],
["ragging","Student Life","What if I face ragging or harassment?","Ragging is strictly prohibited. Report immediately to your HOD, the Student Affairs office, or the university harassment committee. Your identity is kept confidential.",["ragging","harassment","complaint","shikayat"],38],
["teacher","Academics","How do I meet my teacher / HOD?","Teachers have consultation hours posted outside their offices. For the HOD, ask the department office for an appointment.",["teacher","hod","sir","madam","office hours","milna"],51],
["course-reg","Academics","How do I register courses?","Course registration is done through your department at the start of the semester. Fill the registration form, get your advisor's signature, and submit it before the deadline.",["course","registration","subject","enroll course"],64],
["cgpa","Exams & Results","How is CGPA calculated?","CGPA is the credit-hour weighted average of grade points of all courses. A course with more credit hours affects your CGPA more.",["cgpa calculate","grade point","credit hour"],59],
["internship","Careers","Does the university help with internships/jobs?","The placement / student affairs office shares internship and job announcements. Also ask your department for internship letters during summer break.",["internship","job","nokri","placement","career"],56],
["fyp","Academics","What about final year project (FYP)?","In the final year you form a group, choose a supervisor, and submit a proposal to your department. Progress is checked in scheduled presentations.",["fyp","final year project","project"],62],
["route-library","Campus Guide","How do I reach the library?","From the main gate, go straight to the academic block; the central library is on its ground floor. Ask me 'route from gate to library' for step-by-step directions.",["library kahan","where is library","library location"],42],
["route-admin","Campus Guide","Where is the Admin Block?","The Admin Block is near the main gate and houses the Registrar, fees and examination offices.",["admin block","registrar","admin kahan"],41],
["timings","Student Services","What are university timings?","University offices generally work Monday to Friday during daytime hours. Class timings follow your department timetable.",["timings","university time","office time","khulna"],60],
["complaint","Student Services","How do I file a complaint?","Write your complaint with your name, roll number and department, and submit it to the Student Affairs office or your HOD. You can also create a ticket here in UniMate.",["complaint","masla","problem","shikayat karni"],46],
["greeting","General","Hello","Assalam-o-Alaikum! I am UniMate. Ask me about fees, admission, timetable, exams, library, hostel or transport — English ya Roman Urdu, dono chalegi.",["hello","hi","salam","assalam","hey"],99],
["thanks","General","Thank you","You are welcome! Khush raho. If you need anything else about the university, just ask.",["thanks","thank you","shukriya","meherbani"],80],
["who","General","Who are you?","I am UniMate, a student helpdesk assistant for the University of Layyah, presented by Tanveer Ul Hassan, BS Artificial Intelligence, Section A. I use arrays, linked lists, stacks, queues, trees, graphs and hashing to answer you.",["who are you","tum kon","your name","unimate"],68],
["fee-last-date","Fees & Finance","What if I miss the fee deadline?","A late fee fine is added after the due date, and in extreme cases admission can be cancelled. If you have a genuine problem, meet the fees office / HOD immediately.",["late fee","fine","jurmana","deadline miss"],65],
["migration","Admissions","Can I migrate from another university?","Migration is allowed subject to seat availability and HEC/university rules. Apply to the Registrar office with your previous transcript and NOC.",["migration","transfer","noc"],36],
["photocopy","IT & Facilities","Where can I get photocopies/printouts?","Photocopy and printing shops are available near the main gate and inside the campus market area.",["photocopy","print","printing"],39],
["about-unimate","About Project","What is UniMate?","UniMate is a University of Layyah student assistant. Students ask questions in English or Roman Urdu and get instant answers about fees, admission, timetable, exams, library and hostel. It also has a DSA Lab, Study Roadmap, Student Tools, Notes Library and University Info.",["unimate kya","about unimate","project kya","purpose","maqsad"],97],
["creator","About Project","Who made you?","I was made and presented by Tanveer Ul Hassan, BS Artificial Intelligence, Section A, University of Layyah, as a Data Structures project.",["made","developer","creator","banaya","presenter","presented","tanveer","owner","kis ne"],96],
["features","About Project","What can you do?","I can answer university questions in English and Roman Urdu, show all data structures working in the DSA Lab, build a 16-week Study Roadmap with quizzes, track attendance, CGPA, fee challans and exams in Student Tools, and save notes and past papers in the Notes Library.",["features","can you do","kya kar sakte","functions","services"],94],
["how-to-use","About Project","How do I use UniMate?","Just type your question here in English or Roman Urdu. Use the left menu for DSA Lab, Study Roadmap, Student Tools, Notes Library and University Info. No login and no internet are needed.",["how to use","use kaise","chalana","istemal","guide","use this project","use unimate","use karna"],85],
["real-ai","About Project","Are you real AI or ChatGPT?","Honestly, I am not ChatGPT and not a trained AI model. I use a smart local knowledge base with keyword matching and hashing. I am AI-API-ready, so a real AI API can be connected later.",["chatgpt","real ai","trained","api","artificial intelligence"],93],
["technologies","About Project","Which technologies are used?","UniMate is built with HTML for structure, CSS for design and JavaScript for all logic and data structures. Data is saved in browser localStorage, so it works offline without a server.",["technologies","technology","html","css","javascript","language","localstorage","database"],82],
["dsa-list","Data Structures","Which data structures are used?","UniMate uses Array, Linked List, Stack, Queue, Priority Queue, Binary Tree, BST, AVL Tree, Graph, Hashing, Searching and all 6 Sorting algorithms - each one working in a real feature, not only in theory.",["data structures","dsa","concepts used","structures used"],95],
["sorting","Data Structures","Explain sorting","Sorting arranges data in order. UniMate has all 6 sorts in the DSA Lab: Bubble, Selection, Insertion, Merge, Quick and Heap Sort, with animated bars, comparisons and swaps. Try DSA Lab to watch them work.",["sorting","sort","bubble","merge sort","quick sort","heap sort"],90],
["searching","Data Structures","Explain searching","Searching finds an item in data. Linear Search checks one by one - O(n). Binary Search checks the middle of sorted data - O(log n), much faster. Both are used in UniMate FAQs and topics.",["searching","linear search","binary search","search algorithm"],84],
["avl","Data Structures","What is an AVL tree?","An AVL tree is a self-balancing binary search tree. Balance factor of every node stays -1, 0 or 1. Four rotations fix imbalance: LL, RR, LR and RL. You can insert values and watch rotations in the DSA Lab.",["avl","rotation","rotations","balance factor","self balancing"],89],
["bst","Data Structures","What is a binary tree / BST?","A binary tree node has left and right children. In a BST, left values are smaller and right values are greater, so search is fast. UniMate uses BST for topic categories and shows Inorder, Preorder and Postorder traversals in the DSA Lab.",["binary tree","bst","traversal","inorder","preorder","postorder"],86],
["stack","Data Structures","What is a stack?","Stack follows LIFO - Last In, First Out, like a pile of plates. Push adds on top, pop removes from top. UniMate uses stack for back navigation and undo.",["stack","lifo","push","pop"],88],
["queue","Data Structures","What is a queue?","Queue follows FIFO - First In, First Out, like a line of people. UniMate uses queue for incoming questions and fee challans, and priority queue so urgent tickets and nearest exams come first.",["queue","fifo","priority queue","enqueue","dequeue"],88],
["graph","Data Structures","Explain graph and Dijkstra","A graph connects nodes with edges. UniMate uses BFS to suggest related topics and Dijkstra to find the shortest campus route - try asking: route from gate to library.",["graph","dijkstra","bfs","dfs","shortest path"],87],
["hashing","Data Structures","What is hashing?","Hashing converts a keyword into a bucket index with a hash function, so lookup is very fast - average O(1). UniMate uses hashing to match your question keywords with answers.",["hashing","hash","hash table","collision"],87],
["linked-list","Data Structures","What is a linked list?","A linked list is a chain of nodes; each node points to the next. UniMate uses it for the conversation chain and for roadmap topic order.",["linked list","node","nodes","chain"],85],
["departments","University Info","Which departments are in the university?","The University of Layyah has faculties including Computing and Engineering, with many departments and programs. Open the University Info section here for the full searchable list, or check ul.edu.pk.",["departments","department","faculties","faculty","programs","degrees"],83],
["contact","University Info","University contact information","Official website: ul.edu.pk. Email: info@ul.edu.pk. Phone: +92 0606 920247. For admission, fees and merit lists, always confirm from the official website.",["contact","phone number","email","website","helpline","rabta"],86],
["notes-library","Notes Library","What is the Notes Library?","Notes Library saves your notes, past papers, assignments and slides with title, subject and type. You can search, filter, sort and pin favourite notes on top. Open Notes Library from the left menu.",["notes library","past paper","past papers","notes kahan","slides"],91],
["roadmap","Study Roadmap","How does the Study Roadmap work?","Paste your course outline in Study Roadmap and UniMate builds a 16-week plan with topics in order. Each topic has study points, an MCQ quiz and short questions, and your progress is saved.",["roadmap","study plan","outline","parhai plan","quiz"],91],
["student-tools","Student Tools","What are Student Tools?","Student Tools include Attendance Tracker with 75 percent warning, Exam Countdown, CGPA Calculator, Fee Challan Tracker, Scholarship checklist and Daily Quiz. Open Student Tools from the left menu.",["student tools","tools","attendance tracker","exam countdown"],84]
].map(a=>({id:a[0],topic:a[1],question:a[2],answer:a[3],keywords:a[4],popularity:a[5]}));

/* ---------- DSA structures ---------- */
class HashTable{constructor(size=16){this.size=size;this.buckets=Array.from({length:size},()=>[]);this.count=0}
 hash(k){let h=0;for(const c of String(k).toLowerCase())h=(h*31+c.charCodeAt(0))>>>0;return h%this.size}
 put(k,v){const i=this.hash(k);const e=this.buckets[i].find(x=>x.key===k);if(e){if(!e.values.includes(v))e.values.push(v)}else{this.buckets[i].push({key:k,values:[v]});this.count++}return i}
 get(k){const e=this.buckets[this.hash(k)].find(x=>x.key===k);return e?e.values:[]}
 collisions(){return this.buckets.reduce((s,b)=>s+Math.max(0,b.length-1),0)}
 loadFactor(){return +(this.count/this.size).toFixed(2)}}
class LinkedList{constructor(){this.head=null;this.tail=null;this.length=0}
 append(v){const n={value:v,prev:this.tail,next:null};if(this.tail)this.tail.next=n;else this.head=n;this.tail=n;this.length++;return n}
 removeLast(){if(!this.tail)return null;const v=this.tail.value;this.tail=this.tail.prev;if(this.tail)this.tail.next=null;else this.head=null;this.length--;return v}
 toArray(){const a=[];let n=this.head;while(n){a.push(n.value);n=n.next}return a}
 traverse(){const a=[];let n=this.head;while(n){a.push(n.value);n=n.next}return a}}
class Stack{constructor(){this.items=[]}push(v){this.items.push(v)}pop(){return this.items.pop()}peek(){return this.items[this.items.length-1]}isEmpty(){return!this.items.length}}
class Queue{constructor(){this.items=[]}enqueue(v){this.items.push(v)}dequeue(){return this.items.shift()}peek(){return this.items[0]}isEmpty(){return!this.items.length}}
class PriorityQueue{constructor(){this.items=[]}
 enqueue(v,p){this.items.push({v,p});this.items.sort((a,b)=>a.p-b.p)}
 dequeue(){const x=this.items.shift();return x?x.v:undefined}peek(){return this.items[0]}isEmpty(){return!this.items.length}}
class BST{constructor(){this.root=null}
 insert(key,data){const n={key,data,left:null,right:null};if(!this.root){this.root=n;return}
  let c=this.root;while(true){if(key===c.key){c.data=data;return}if(key<c.key){if(!c.left){c.left=n;return}c=c.left}else{if(!c.right){c.right=n;return}c=c.right}}}
 search(key){let c=this.root,path=[];while(c){path.push(c.key);if(key===c.key)return{found:c.data,path};c=key<c.key?c.left:c.right}return{found:null,path}}
 inorder(n=this.root,a=[]){if(!n)return a;this.inorder(n.left,a);a.push(n.key);this.inorder(n.right,a);return a}
 preorder(n=this.root,a=[]){if(!n)return a;a.push(n.key);this.preorder(n.left,a);this.preorder(n.right,a);return a}
 postorder(n=this.root,a=[]){if(!n)return a;this.postorder(n.left,a);this.postorder(n.right,a);a.push(n.key);return a}}
class Graph{constructor(){this.adj=new Map()}
 addVertex(v){if(!this.adj.has(v))this.adj.set(v,[])}
 addEdge(a,b,w=1,directed=false){this.addVertex(a);this.addVertex(b);this.adj.get(a).push({to:b,w});if(!directed)this.adj.get(b).push({to:a,w})}
 bfs(start){const seen=new Set([start]),q=new Queue(),order=[];q.enqueue(start);
  while(!q.isEmpty()){const v=q.dequeue();order.push(v);for(const e of this.adj.get(v)||[])if(!seen.has(e.to)){seen.add(e.to);q.enqueue(e.to)}}return order}
 dfs(start){const seen=new Set(),order=[],st=new Stack();st.push(start);
  while(!st.isEmpty()){const v=st.pop();if(seen.has(v))continue;seen.add(v);order.push(v);
   for(const e of[...(this.adj.get(v)||[])].reverse())st.push(e.to)}return order}
 dijkstra(start,end){const dist={},prev={},visited=new Set();for(const v of this.adj.keys())dist[v]=Infinity;dist[start]=0;
  while(true){let u=null,best=Infinity;for(const v of this.adj.keys())if(!visited.has(v)&&dist[v]<best){best=dist[v];u=v}
   if(u===null)break;visited.add(u);if(u===end)break;
   for(const e of this.adj.get(u)||[]){const nd=dist[u]+e.w;if(nd<dist[e.to]){dist[e.to]=nd;prev[e.to]=u}}}
  if(dist[end]===Infinity)return{path:[],cost:Infinity};const path=[];let c=end;while(c!==undefined){path.unshift(c);c=prev[c]}return{path,cost:dist[end]}}}
function bubbleSort(arr,key=x=>x){const a=[...arr];let swaps=0,comparisons=0;
 for(let i=0;i<a.length;i++)for(let j=0;j<a.length-i-1;j++){comparisons++;if(key(a[j])<key(a[j+1])){[a[j],a[j+1]]=[a[j+1],a[j]];swaps++}}
 return{sorted:a,swaps,comparisons}}

/* ---------- All Sorting algorithms (ascending, with steps) ---------- */
function sortResult(a,comparisons,swaps,steps){return{sorted:a,comparisons,swaps,steps}}
function bubbleSortAsc(arr){const a=[...arr];let c=0,sw=0;const steps=[[...a]];
 for(let i=0;i<a.length;i++)for(let j=0;j<a.length-i-1;j++){c++;if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];sw++;steps.push([...a])}}
 return sortResult(a,c,sw,steps)}
function selectionSort(arr){const a=[...arr];let c=0,sw=0;const steps=[[...a]];
 for(let i=0;i<a.length-1;i++){let m=i;for(let j=i+1;j<a.length;j++){c++;if(a[j]<a[m])m=j}
  if(m!==i){[a[i],a[m]]=[a[m],a[i]];sw++;steps.push([...a])}}
 return sortResult(a,c,sw,steps)}
function insertionSort(arr){const a=[...arr];let c=0,sw=0;const steps=[[...a]];
 for(let i=1;i<a.length;i++){const key=a[i];let j=i-1;
  while(j>=0){c++;if(a[j]<=key)break;a[j+1]=a[j];sw++;j--}
  a[j+1]=key;steps.push([...a])}
 return sortResult(a,c,sw,steps)}
function mergeSort(arr){const a=[...arr];let c=0,sw=0;const steps=[[...a]];
 function merge(l,m,r){const L=a.slice(l,m+1),R=a.slice(m+1,r+1);let i=0,j=0,k=l;
  while(i<L.length&&j<R.length){c++;a[k++]=L[i]<=R[j]?L[i++]:R[j++];sw++}
  while(i<L.length){a[k++]=L[i++];sw++}while(j<R.length){a[k++]=R[j++];sw++}steps.push([...a])}
 (function ms(l,r){if(l>=r)return;const m=(l+r)>>1;ms(l,m);ms(m+1,r);merge(l,m,r)})(0,a.length-1);
 return sortResult(a,c,sw,steps)}
function quickSort(arr){const a=[...arr];let c=0,sw=0;const steps=[[...a]];
 function qs(l,r){if(l>=r)return;const pivot=a[r];let i=l-1;
  for(let j=l;j<r;j++){c++;if(a[j]<=pivot){i++;if(i!==j){[a[i],a[j]]=[a[j],a[i]];sw++;steps.push([...a])}}}
  if(i+1!==r){[a[i+1],a[r]]=[a[r],a[i+1]];sw++;steps.push([...a])}
  qs(l,i);qs(i+2,r)}
 qs(0,a.length-1);return sortResult(a,c,sw,steps)}
function heapSort(arr){const a=[...arr];let c=0,sw=0;const steps=[[...a]];const n=a.length;
 function heapify(size,i){let largest=i;const l=2*i+1,r=2*i+2;
  if(l<size){c++;if(a[l]>a[largest])largest=l}
  if(r<size){c++;if(a[r]>a[largest])largest=r}
  if(largest!==i){[a[i],a[largest]]=[a[largest],a[i]];sw++;steps.push([...a]);heapify(size,largest)}}
 for(let i=(n>>1)-1;i>=0;i--)heapify(n,i);
 for(let i=n-1;i>0;i--){[a[0],a[i]]=[a[i],a[0]];sw++;steps.push([...a]);heapify(i,0)}
 return sortResult(a,c,sw,steps)}
const SORTS={
 bubble:{label:"Bubble Sort",complexity:"O(n²) avg/worst · O(n) best · stable",fn:bubbleSortAsc},
 selection:{label:"Selection Sort",complexity:"O(n²) all cases · not stable",fn:selectionSort},
 insertion:{label:"Insertion Sort",complexity:"O(n²) avg/worst · O(n) best · stable",fn:insertionSort},
 merge:{label:"Merge Sort",complexity:"O(n log n) all cases · stable · extra space O(n)",fn:mergeSort},
 quick:{label:"Quick Sort",complexity:"O(n log n) avg · O(n²) worst · not stable",fn:quickSort},
 heap:{label:"Heap Sort",complexity:"O(n log n) all cases · not stable · in-place",fn:heapSort}};

/* ---------- Binary Tree (general, level-order build) ---------- */
function buildBinaryTree(levelOrder){
 const vals=levelOrder.map(v=>(v===null||v===undefined||v==="null"||v==="")?null:v);
 if(!vals.length||vals[0]===null)return null;
 const root={value:vals[0],left:null,right:null};const q=[root];let i=1;
 while(q.length&&i<vals.length){const node=q.shift();
  if(i<vals.length){if(vals[i]!==null){node.left={value:vals[i],left:null,right:null};q.push(node.left)}i++}
  if(i<vals.length){if(vals[i]!==null){node.right={value:vals[i],left:null,right:null};q.push(node.right)}i++}}
 return root}
function treeTraversals(root){const inorder=[],preorder=[],postorder=[];
 (function walk(n){if(!n)return;preorder.push(n.value);walk(n.left);inorder.push(n.value);walk(n.right);postorder.push(n.value)})(root);
 return{inorder,preorder,postorder}}
function treeHeight(n){return n?1+Math.max(treeHeight(n.left),treeHeight(n.right)):0}
function treeCount(n){return n?1+treeCount(n.left)+treeCount(n.right):0}

/* ---------- AVL Tree with LL/RR/LR/RL rotations ---------- */
class AVLTree{constructor(){this.root=null;this.lastRotation="none";this.rotationLog=[]}
 height(n){return n?n.height:0}
 balance(n){return n?this.height(n.left)-this.height(n.right):0}
 upd(n){n.height=1+Math.max(this.height(n.left),this.height(n.right));return n}
 rotateRight(y){const x=y.left,t=x.right;x.right=y;y.left=t;this.upd(y);this.upd(x);return x}
 rotateLeft(x){const y=x.right,t=y.left;y.left=x;x.right=t;this.upd(x);this.upd(y);return y}
 insert(value){this.lastRotation="none";this.root=this._insert(this.root,value);return this.lastRotation}
 _insert(node,value){
  if(!node)return{value,left:null,right:null,height:1};
  if(value<node.value)node.left=this._insert(node.left,value);
  else if(value>node.value)node.right=this._insert(node.right,value);
  else return node; // duplicate ignored
  this.upd(node);const bf=this.balance(node);
  if(bf>1&&value<node.left.value){this._log("LL",node.value);return this.rotateRight(node)}
  if(bf<-1&&value>node.right.value){this._log("RR",node.value);return this.rotateLeft(node)}
  if(bf>1&&value>node.left.value){this._log("LR",node.value);node.left=this.rotateLeft(node.left);return this.rotateRight(node)}
  if(bf<-1&&value<node.right.value){this._log("RL",node.value);node.right=this.rotateRight(node.right);return this.rotateLeft(node)}
  return node}
 _log(type,at){this.lastRotation=type;this.rotationLog.push(`${type} rotation at node ${at}`)}
 inorder(n=this.root,a=[]){if(!n)return a;this.inorder(n.left,a);a.push(n.value);this.inorder(n.right,a);return a}
 preorder(n=this.root,a=[]){if(!n)return a;a.push(n.value);this.preorder(n.left,a);this.preorder(n.right,a);return a}
 isBalanced(n=this.root){if(!n)return true;const bf=this.balance(n);
  return Math.abs(bf)<=1&&this.isBalanced(n.left)&&this.isBalanced(n.right)}}
function avlFromArray(values){const t=new AVLTree();values.forEach(v=>t.insert(v));return t}

function linearSearch(arr,target,key=x=>x){for(let i=0;i<arr.length;i++)if(key(arr[i])===target)return i;return-1}
function binarySearch(sorted,target){let lo=0,hi=sorted.length-1,steps=0;while(lo<=hi){steps++;const m=(lo+hi)>>1;
 if(sorted[m]===target)return{index:m,steps};if(sorted[m]<target)lo=m+1;else hi=m-1}return{index:-1,steps}}
function tokenize(s){return String(s).toLowerCase().replace(/[^a-z0-9\s]/g," ").split(/\s+/).filter(Boolean)}
const STOP=new Set(["what","is","the","how","are","you","can","i","a","an","of","to","in","me","tell","explain","kya","hai","kaise","kab","kahan","do","does","which","who","your","my","this","it","for","and","or","se","ka","ki","ke","hota","hoti","hain","mujhe","batao","about"]);
function matchIntent(kb,hash,query){const q=String(query).toLowerCase(),tokens=tokenize(q).filter(t=>!STOP.has(t)),scores=new Map();
 for(const t of tokens)for(const id of hash.get(t))scores.set(id,(scores.get(id)||0)+2);
 for(const item of kb){for(const kw of item.keywords){if(kw.includes(" ")&&q.includes(kw))scores.set(item.id,(scores.get(item.id)||0)+5);
  else if(tokens.includes(kw))scores.set(item.id,(scores.get(item.id)||0)+1)}
  if(q.includes(item.question.toLowerCase().replace("?","")))scores.set(item.id,(scores.get(item.id)||0)+8)}
 let best=null,bestScore=0;for(const[id,s]of scores)if(s>bestScore){bestScore=s;best=kb.find(k=>k.id===id)}
 return{intent:best,score:bestScore,ranked:[...scores.entries()].sort((a,b)=>b[1]-a[1]).slice(0,5)}}
const CAMPUS=["Main Gate","Admin Block","Academic Block","Library","CS Department","Hostel","Canteen","Sports Ground"];
function campusGraph(){const g=new Graph();const E=[["Main Gate","Admin Block",2],["Main Gate","Canteen",4],["Admin Block","Academic Block",3],
 ["Academic Block","Library",1],["Academic Block","CS Department",2],["Library","CS Department",3],["CS Department","Hostel",6],
 ["Canteen","Sports Ground",3],["Sports Ground","Hostel",4],["Canteen","Academic Block",5],["Admin Block","Canteen",3]];
 E.forEach(e=>g.addEdge(e[0],e[1],e[2]));return g}
const RELATED={"Fees & Finance":["Admissions","Student Services"],"Admissions":["Fees & Finance","Academics"],
 "Academics":["Exams & Results","Library"],"Exams & Results":["Academics","Student Services"],
 "Library":["Academics","IT & Facilities"],"Hostel & Transport":["Student Life","Student Services"],
 "Student Services":["Fees & Finance","Exams & Results"],"IT & Facilities":["Library","Academics"],
 "Student Life":["Hostel & Transport","Student Services"],"Campus Guide":["Library","Student Services"],"General":["Admissions","Fees & Finance"],"About Project":["Data Structures","Student Life"],"Data Structures":["About Project","Academics"],"University Info":["Admissions","Fees & Finance"],"Notes Library":["Library","Academics"],"Study Roadmap":["Academics","Exams & Results"],"Student Tools":["Exams & Results","Fees & Finance"]};

/* ---------- Study Roadmap (smart local engine, AI-API-ready) ----------
   generateRoadmap()/generateQuiz() are the single generation layer.
   Today they run locally (parser + templates + question bank, no API key,
   no fake API call). An AI API can later replace the internals of these
   two functions without changing the UI. */
const SAMPLE_OUTLINE=`Unit 1: Foundations
Arrays and Complexity Analysis
Linked List
Stack and its Applications
Queue and Priority Queue
Unit 2: Trees
Binary Tree and Traversals
Binary Search Tree (BST)
AVL Tree and Rotations
Unit 3: Searching and Sorting
Linear Search and Binary Search
Bubble, Selection and Insertion Sort
Merge Sort, Quick Sort and Heap Sort
Unit 4: Graphs and Hashing
Graph, BFS and DFS
Dijkstra Shortest Path
Hashing and Hash Table`;
const HARD_WORDS=["avl","graph","dijkstra","heap","merge sort","quick sort","hash","rotation","dynamic programming","red-black","b-tree"];
const MED_WORDS=["tree","bst","binary search","sort","linked list","recursion","stack","queue","traversal","complexity","priority"];
function topicDifficulty(title){const s=String(title).toLowerCase();
 if(HARD_WORDS.some(w=>s.includes(w)))return{level:3,label:"Hard",days:4};
 if(MED_WORDS.some(w=>s.includes(w)))return{level:2,label:"Medium",days:3};
 return{level:1,label:"Easy",days:2}}
function cleanOutlineLine(line){return String(line).trim()
 .replace(/^[-*•·>]+\s*/,"").replace(/^\d+\s*[.)]\s*/,"").trim()}
function parseOutline(text){const units=[];let current=null;
 const ensure=()=>{if(!current){current={title:"Unit 1: Course Topics",topics:[]};units.push(current)}return current};
 String(text||"").split(/\r?\n/).forEach(raw=>{const line=cleanOutlineLine(raw);if(!line)return;
  const m=line.match(/^(unit|chapter|module|part)\s*([0-9]+|[ivxlc]+)\s*[:.\-)]?\s*(.*)$/i);
  if(m){const rest=(m[3]||"").trim();
   current={title:`${m[1][0].toUpperCase()+m[1].slice(1).toLowerCase()} ${m[2]}${rest?": "+rest:""}`,topics:[]};
   units.push(current);return}
  // a line may carry several comma/semicolon separated topics
  line.split(/\s*[;]\s*/).forEach(part=>{const t=part.trim();if(t)ensure().topics.push(t)})});
 return units.filter(u=>u.topics.length)}
function buildRoadmap(outlineText,opts={}){const weeks=Math.max(1,opts.weeks||16);
 const units=parseOutline(outlineText);const flat=[];
 units.forEach(u=>u.topics.forEach(title=>flat.push({title,unit:u.title})));
 const topics=flat.map((t,i)=>{const d=topicDifficulty(t.title);
  return{id:"t"+(i+1),title:t.title,unit:t.unit,order:i+1,
   week:Math.min(weeks,Math.floor(i*weeks/Math.max(1,flat.length))+1),
   difficulty:d.label,difficultyLevel:d.level,days:d.days,
   prerequisite:i===0?"None — start here":flat[i-1].title}});
 const weekPlan=Array.from({length:weeks},(_,w)=>({week:w+1,
  topics:topics.filter(t=>t.week===w+1).map(t=>t.id)}));
 return{semester:opts.semester||3,subject:opts.subject||"Data Structures",
  weeks,units:units.map(u=>({title:u.title,
   topics:topics.filter(t=>t.unit===u.title).map(t=>t.id)})),
  topics,weekPlan,totalDays:topics.reduce((s,t)=>s+t.days,0)}}
function generateRoadmap(outlineText,opts={}){return buildRoadmap(outlineText,opts)}
function nextTopic(topics,completed=[]){const done=new Set(completed);
 return topics.find(t=>!done.has(t.id))||null} // Queue front = next to study
function roadmapProgress(topics,completed=[]){if(!topics.length)return 0;
 const done=new Set(completed);return Math.round(100*topics.filter(t=>done.has(t.id)).length/topics.length)}
function topicHashBucket(title,size=16){let h=0;const s=String(title).toLowerCase();
 for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h%size}
function searchTopics(topics,query){const q=String(query||"").trim().toLowerCase();
 if(!q)return{matches:topics,hashBucket:null,comparisons:0,method:"—"};
 let comparisons=0;const matches=topics.filter(t=>{comparisons++;
  return t.title.toLowerCase().includes(q)||t.unit.toLowerCase().includes(q)});
 return{matches,hashBucket:topicHashBucket(q),comparisons,method:"Hashing bucket + Linear Search scan"}}
function sortTopicsByDifficulty(topics){return[...topics]
 .sort((a,b)=>b.difficultyLevel-a.difficultyLevel||a.order-b.order)} // Sorting: hardest first
/* Built-in question bank: key -> {points, mcqs:[[q,[opts],answerIdx,why]], shorts:[...]} */
const QUESTION_BANK={
"array":{points:["Index-based access: arr[i] in O(1)","Insertion/deletion in middle shifts elements O(n)","Fixed size vs dynamic array resizing"],
 mcqs:[["Accessing arr[5] takes:",["O(1)","O(n)","O(log n)","O(n²)"],0,"Index gives direct address calculation."],
 ["Inserting at the start of an array is:",["O(1)","O(n) — elements shift right","O(log n)","Impossible"],1,"Every existing element moves one place."],
 ["An array stores elements:",["Scattered with pointers","In contiguous memory","In a tree","In buckets"],1,"Contiguous memory is why indexing is O(1)."]],
 shorts:["Why is array access O(1) but insertion O(n)?","Compare array vs linked list for insert/delete."]},
"linked list":{points:["Node = data + next pointer (doubly: prev + next)","Insert/delete at known node O(1); search O(n)","Head/tail pointers; watch null at the end"],
 mcqs:[["Searching a value in a linked list is:",["O(1)","O(log n)","O(n)","O(n log n)"],2,"You must walk node by node from head."],
 ["Inserting at the head of a linked list is:",["O(1)","O(n)","O(n²)","O(log n)"],0,"Only the head pointer changes."],
 ["Each node of a singly linked list stores:",["Data only","Data + next pointer","Two children","A hash value"],1,"That pointer chain is the list."]],
 shorts:["Draw insert-at-head step by step with pointers.","When is a linked list better than an array?"]},
"stack":{points:["LIFO: Last In, First Out; push/pop/peek at top O(1)","Uses: undo, function calls, bracket matching, expression evaluation","Overflow (full) vs underflow (pop from empty)"],
 mcqs:[["Stack follows:",["FIFO","LIFO","Priority order","Random order"],1,"Last pushed is first popped."],
 ["Push 10, 20, 30 then pop twice. Top is now:",["30","20","10","Empty"],2,"30 and 20 are popped, 10 remains."],
 ["Which is a stack application?",["Printer queue","Undo operation","Shortest path","Hashing"],1,"Undo reverses the most recent action first."]],
 shorts:["Convert A+B*C to postfix using a stack, step by step.","Explain overflow and underflow with an example."]},
"queue":{points:["FIFO: First In, First Out; enqueue at rear, dequeue at front","Circular queue reuses freed slots; priority queue serves urgent first","Uses: printer jobs, BFS, ticket lines"],
 mcqs:[["Queue follows:",["LIFO","FIFO","Sorted order","Tree order"],1,"First enqueued is first dequeued."],
 ["In a priority queue, dequeue returns:",["Oldest item","Highest-priority item","Newest item","Random item"],1,"Priority decides, not arrival time."],
 ["BFS uses which structure?",["Stack","Queue","Hash table","Heap only"],1,"BFS explores level by level using a queue."]],
 shorts:["Why does a circular queue beat a simple array queue?","Give a real-life priority queue example and justify it."]},
"binary tree":{points:["Each node: left child, right child (max 2)","Traversals: inorder (L-root-R), preorder (root-L-R), postorder (L-R-root)","Height, leaf, level definitions for exam diagrams"],
 mcqs:[["Inorder traversal order is:",["Root-Left-Right","Left-Root-Right","Left-Right-Root","Right-Root-Left"],1,"In = root in the middle."],
 ["A binary tree node has at most:",["1 child","2 children","3 children","Unlimited children"],1,"Left and right only."],
 ["Postorder is used for:",["Copying a tree","Deleting/freeing a tree","Level order","Searching BST"],1,"Children are processed before the parent."]],
 shorts:["Write inorder/preorder/postorder for a tree you draw.","Define height, leaf and level with a diagram."]},
"bst":{points:["BST rule: left subtree < root < right subtree","Inorder of a BST gives sorted order","Search/insert O(log n) average, O(n) if skewed"],
 mcqs:[["In a BST, values smaller than root go:",["Right","Left","Either side","Root"],1,"Left < root < right."],
 ["Inorder traversal of a BST gives:",["Random order","Sorted order","Reverse order","Level order"],1,"That is the BST property."],
 ["Worst-case BST search is:",["O(1)","O(log n)","O(n) when skewed","O(n²)"],2,"A skewed BST becomes a linked list."]],
 shorts:["Insert 50,30,70,20,40 into a BST and draw it.","Why can BST search degrade to O(n)?"]},
"avl":{points:["Balance factor = height(left) − height(right), must stay in {−1,0,1}","LL → right rotation; RR → left rotation","LR → left then right; RL → right then left; middle value becomes root"],
 mcqs:[["AVL balance factor must be:",["Any value","−1, 0 or 1","Only 0","Only positive"],1,"Outside this range, rotate."],
 ["Insert 30, 20, 10 causes:",["RR case","LL case — right rotation","LR case","No rotation"],1,"Left-left chain, rotate right on 30."],
 ["Insert 30, 10, 20 causes:",["LL case","RR case","LR case — left then right rotation","RL case"],2,"Left child, right side: double rotation."]],
 shorts:["Show LR rotation for 30,10,20 with balance factors.","Compare AVL vs plain BST: what problem does AVL solve?"]},
"searching":{points:["Linear search O(n), works on unsorted data","Binary search O(log n), needs sorted data; compare with mid","Binary search halves the range every step"],
 mcqs:[["Binary search requires data to be:",["Unsorted","Sorted","In a tree","Hashed"],1,"Mid comparison only works when sorted."],
 ["Binary search complexity is:",["O(n)","O(log n)","O(n²)","O(1)"],1,"Range halves each step."],
 ["Linear search worst case is:",["O(1)","O(log n)","O(n)","O(n log n)"],2,"Target may be last or absent."]],
 shorts:["Trace binary search for 42 in a sorted list of 10 numbers.","When is linear search still the right choice?"]},
"sorting":{points:["Bubble/Selection/Insertion O(n²); Merge/Quick/Heap O(n log n) average","Merge sort: divide, sort, merge; stable, extra space","Quick sort pivot partitioning; Heap sort uses a max-heap"],
 mcqs:[["Which sort is O(n log n) average?",["Bubble","Insertion","Quick","Selection"],2,"Quick sort partitions around a pivot."],
 ["Merge sort extra space is:",["O(1)","O(n)","O(n²)","None"],1,"Merging needs a temporary array."],
 ["Heap sort first builds a:",["BST","Max-heap","Queue","Hash table"],1,"Then repeatedly extracts the maximum."]],
 shorts:["Trace one pass of bubble sort and one merge step.","Compare quick sort vs merge sort (space, worst case, stability)."]},
"graph":{points:["Vertices + edges; adjacency list vs matrix","BFS = queue, level by level; DFS = stack/recursion, go deep","Dijkstra: shortest path with non-negative weights"],
 mcqs:[["BFS explores using a:",["Stack","Queue","Heap","Tree"],1,"Level-by-level needs FIFO."],
 ["DFS is naturally implemented with:",["Queue","Stack / recursion","Hashing","Sorting"],1,"Go deep, then backtrack."],
 ["Dijkstra finds:",["Longest path","Shortest path (non-negative weights)","Minimum spanning tree","Cycle only"],1,"Greedy nearest-vertex expansion."]],
 shorts:["Run BFS and DFS on the same small graph; compare order.","Where is Dijkstra used in real life? Give one example."]},
"hashing":{points:["Hash function maps key → bucket index; average lookup O(1)","Collisions: chaining (linked list per bucket) or open addressing","Load factor = keys / buckets; rehash when it grows"],
 mcqs:[["Average hash table lookup is:",["O(n)","O(log n)","O(1)","O(n²)"],2,"Compute bucket, check its chain."],
 ["A collision means:",["Table is full","Two keys map to same bucket","Key not found","Hash is negative"],1,"Handled by chaining/open addressing."],
 ["Load factor is:",["Buckets/keys","Keys/buckets","Collisions/keys","Height of tree"],1,"High load factor → more collisions."]],
 shorts:["Insert 5 keys into a size-7 table with h(k)=k mod 7 (chaining).","Compare chaining vs open addressing."]},
"complexity":{points:["Big-O = worst-case growth; drop constants and small terms","O(1) < O(log n) < O(n) < O(n log n) < O(n²)","Count the dominant loop; nested loops multiply"],
 mcqs:[["Two nested loops over n give:",["O(n)","O(2n)","O(n²)","O(log n)"],2,"n × n iterations."],
 ["Fastest growth (worst) among these:",["O(n log n)","O(n)","O(n²)","O(log n)"],2,"Quadratic grows fastest here."],
 ["Big-O describes:",["Exact seconds","Worst-case growth rate","Memory only","Best case"],1,"It is an upper-bound growth measure."]],
 shorts:["Find Big-O of a loop inside a loop with an inner constant step.","Rank O(1), O(n²), O(log n), O(n log n) and justify."]}};
function bankFor(title){const s=String(title).toLowerCase();
 const keys=Object.keys(QUESTION_BANK).sort((a,b)=>b.length-a.length);
 // specific keys first so "AVL Tree" hits avl, "Binary Search Tree" hits bst
 if(s.includes("avl"))return QUESTION_BANK.avl;
 if(s.includes("binary search tree")||s.includes("bst"))return QUESTION_BANK.bst;
 if(s.includes("binary tree")||s.includes("traversal"))return QUESTION_BANK["binary tree"];
 if(s.includes("search"))return QUESTION_BANK.searching;
 if(s.includes("sort"))return QUESTION_BANK.sorting;
 for(const k of keys)if(s.includes(k))return QUESTION_BANK[k];
 return null}
function generateQuiz(title){const bank=bankFor(title);const T=String(title);
 if(bank)return{topic:T,source:"question-bank",
  studyPoints:bank.points,
  mcqs:bank.mcqs.map(m=>({q:m[0],options:m[1],answer:m[2],why:m[3]})),
  shortQuestions:bank.shorts};
 return{topic:T,source:"generated-template",
  studyPoints:[`Definition of ${T} in your own words (2 lines)`,
   `How ${T} works — one small worked example, step by step`,
   `Where ${T} is used in real life + its time/space complexity`,
   `Common exam trap in ${T} and how to avoid it`],
  mcqs:[
   {q:`Best first step to master "${T}" is:`,options:["Memorise code only","Understand definition + one worked example","Skip to past papers","Only read headings"],answer:1,why:"Concept + example makes MCQs and short questions easy."},
   {q:`In the exam, a question on "${T}" usually rewards:`,options:["Long paragraphs","Definition, diagram/example and complexity","Only the final answer","Copying the question"],answer:1,why:"Structured answers score full marks."},
   {q:`After studying "${T}", you should be able to:`,options:["Only recognise the name","Explain it, solve an example and state its complexity","Nothing yet","Only draw the heading"],answer:1,why:"That is the complete-topic checklist."}],
  shortQuestions:[`Define ${T} and give one real-life example.`,
   `Explain ${T} step by step with a small example/diagram.`]}}

/* ---------- Student Tools (pure logic) ---------- */
function attendanceStats(total,present,threshold=75){
 total=Math.max(0,Number(total)||0);present=Math.min(total,Math.max(0,Number(present)||0));
 const pct=total?Math.round(present/total*1000)/10:0, t=threshold/100;
 const eligible=total>0&&present/total>=t;
 const canMiss=eligible?Math.max(0,Math.floor(present/t-total)):0;
 const needPresent=(!total||eligible)?0:Math.max(0,Math.ceil((t*total-present)/(1-t)));
 return{total,present,absent:total-present,pct,eligible,canMiss,needPresent,threshold}}
function sortAttendanceByDanger(list){return[...list].sort((a,b)=>
 attendanceStats(a.total,a.present).pct-attendanceStats(b.total,b.present).pct)} // Sorting: danger first
function parseDateTime(date,time){if(!date)return null;
 const d=new Date(date+"T"+(time||"09:00")+":00");return isNaN(d)?null:d}
function daysUntil(date,now=new Date(),time){const d=typeof date==="string"&&date.length<=10?parseDateTime(date,time):new Date(date);
 if(!d||isNaN(d))return null;return Math.ceil((d-new Date(now))/86400000)}
function countdownParts(target,now=new Date()){const d=target instanceof Date?target:new Date(target);
 let ms=d-new Date(now);const past=ms<0;ms=Math.abs(ms);
 return{past,days:Math.floor(ms/86400000),hours:Math.floor(ms/3600000)%24,minutes:Math.floor(ms/60000)%60}}
function sortExams(exams){return[...exams].sort((a,b)=>
 (parseDateTime(a.date,a.time)||0)-(parseDateTime(b.date,b.time)||0))} // Priority Queue order: nearest first
const GRADE_SCALE=[["A",4.0],["A-",3.7],["B+",3.3],["B",3.0],["B-",2.7],["C+",2.3],["C",2.0],["C-",1.7],["D+",1.3],["D",1.0],["F",0]];
function cgpaCalc(entries){let credits=0,points=0;
 (entries||[]).forEach(e=>{const c=Math.max(0,Number(e.credits)||0);
  const g=Number(e.gpa!==undefined?e.gpa:e.points)||0;credits+=c;points+=c*g});
 return{credits,qualityPoints:Math.round(points*100)/100,
  cgpa:credits?Math.round(points/credits*100)/100:0}}
function requiredGPA(currentCGPA,currentCredits,target,nextCredits){
 currentCGPA=Number(currentCGPA)||0;currentCredits=Math.max(0,Number(currentCredits)||0);
 target=Number(target)||0;nextCredits=Math.max(0,Number(nextCredits)||0);
 if(!nextCredits)return{required:null,feasible:false,message:"Enter next-semester credit hours"};
 const req=(target*(currentCredits+nextCredits)-currentCGPA*currentCredits)/nextCredits;
 const rounded=Math.round(req*100)/100;
 return{required:rounded,feasible:req<=4.0,
  message:req<=0?"Target already secured — just pass your courses 🎉":
   req<=4.0?`You need a ${rounded.toFixed(2)} GPA next semester`:
   `This target is not achievable in one semester — it would require a ${rounded.toFixed(2)} GPA, above 4.00. Lower the target or plan it over two semesters.`}}
function sortByDueDate(list){return[...list].sort((a,b)=>String(a.dueDate||"").localeCompare(String(b.dueDate||"")))}
function feeSummary(challans,now=new Date()){let paid=0,pending=0,overdue=0,overdueAmount=0;
 (challans||[]).forEach(c=>{const amt=Math.max(0,Number(c.amount)||0);
  if(c.paid)paid+=amt;else{pending+=amt;
   const d=daysUntil(c.dueDate,now,"23:59");if(d!==null&&d<0){overdue++;overdueAmount+=amt}}});
 return{paid,pending,overdue,overdueAmount,total:paid+pending}}
const SCHOLARSHIP_STAGES=["Applied","Provisionally Selected","Document Verification","Verified","Disbursed"];
const SCHOLARSHIP_DOCS=["CNIC copy","Transcript / DMC","Domicile","Income certificate","Bank account details","University verification form"];
function scholarshipProgress(sch){const stageIdx=Math.max(0,Math.min(SCHOLARSHIP_STAGES.length-1,Number(sch&&sch.stage)||0));
 const docs=(sch&&sch.docs)||{};const docsDone=SCHOLARSHIP_DOCS.filter(d=>docs[d]).length;
 const pct=Math.round(stageIdx/(SCHOLARSHIP_STAGES.length-1)*50+docsDone/SCHOLARSHIP_DOCS.length*50);
 const missing=SCHOLARSHIP_DOCS.filter(d=>!docs[d]);
 const nextStep=stageIdx>=SCHOLARSHIP_STAGES.length-1?"Complete — amount disbursed 🎉":
  missing.length?`Complete your documents: ${missing[0]} is still pending`:
  `Next step: ${SCHOLARSHIP_STAGES[stageIdx+1]} — please confirm with the university focal person`;
 return{stageIdx,stage:SCHOLARSHIP_STAGES[stageIdx],docsDone,docsTotal:SCHOLARSHIP_DOCS.length,missing,pct,nextStep}}
function dailyQuizQuestions(count=5,rng=Math.random){const pool=[];
 Object.entries(QUESTION_BANK).forEach(([topic,bank])=>bank.mcqs.forEach(m=>
  pool.push({topic,q:m[0],options:m[1],answer:m[2],why:m[3]})));
 const a=[...pool]; // Fisher-Yates shuffle, then Queue: first `count`
 for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a.slice(0,Math.min(count,a.length))}

/* ---------- University Info (public, ul.edu.pk) ---------- */
const UNI_LINKS=[
 {title:"Official Website",desc:"The official University of Layyah website — please confirm all information here.",url:"https://ul.edu.pk",icon:"university-info"},
 {title:"Admissions",desc:"Admission schedule, how to apply, and the application portal.",url:"https://ul.edu.pk/admissions",icon:"notes-library"},
 {title:"Merit Lists",desc:"Program-wise merit lists, shifts, quotas, and fee deadlines.",url:"https://ul.edu.pk/program_merit_list",icon:"scholarship"},
 {title:"Fee Structure",desc:"On the official Fee Structure page, select your Category, Shift and Admission Year to view your program fee.",url:"https://ul.edu.pk",icon:"fee"},
 {title:"Scholarships",desc:"View all scholarships and their conditions on the official Scholarships page.",url:"https://ul.edu.pk",icon:"scholarship"}];
const UNI_FACULTIES=[
 {name:"Faculty of Computing & Engineering",highlight:true,
  departments:["Computer Science","Artificial Intelligence","Software Engineering","Computer Engineering"],
  note:"Home to BS AI, BS CS and computing programs — your own faculty."},
 {name:"Faculty of Veterinary & Animal Sciences",departments:["Veterinary & Animal Sciences programs"]},
 {name:"Faculty of Agricultural Sciences & Technology",departments:["Agriculture & related programs"]},
 {name:"Faculty of Management, Humanities & Social Sciences",departments:["Business Administration (BBA)","Social Sciences & Humanities programs"]},
 {name:"Faculty of Natural Sciences",departments:["Natural Sciences programs"]}];
const UNI_SCHOLARSHIPS=[
 {name:"Merit-Based Scholarships",desc:"University merit scholarships for students with strong marks/CGPA."},
 {name:"Need-Based Financial Aid",desc:"Financial assistance for students with financial need."},
 {name:"Ehsaas Undergraduate Scholarship",desc:"For undergraduate students under the Ehsaas program."},
 {name:"Punjab Educational Endowment Fund (PEEF)",desc:"Scholarships for Punjab students through PEEF."},
 {name:"Orphan / Disabled Student Scholarships",desc:"Special scholarships for orphan and differently-abled students."},
 {name:"Minority Student Scholarships",desc:"Scholarships for minority students."},
 {name:"Faculty / Staff Children Concessions",desc:"Fee concession for children of university employees."},
 {name:"Honhaar Scholarship (Punjab)",desc:"Punjab Government Honhaar Scholarship — follow the verification steps in the Student Tools scholarship tracker.",tracker:true}];
function filterUniversity(query){
 const q=String(query||"").trim().toLowerCase(); // Searching: linear scan over Tree (faculty -> departments)
 if(!q)return UNI_FACULTIES;
 return UNI_FACULTIES.map(f=>({name:f.name,highlight:f.highlight,note:f.note,
  departments:f.departments.filter(d=>d.toLowerCase().includes(q)||f.name.toLowerCase().includes(q))}))
  .filter(f=>f.departments.length||f.name.toLowerCase().includes(q))}
function filterScholarships(query){
 const q=String(query||"").trim().toLowerCase();
 if(!q)return UNI_SCHOLARSHIPS;
 return UNI_SCHOLARSHIPS.filter(s=>(s.name+" "+s.desc).toLowerCase().includes(q))}


/* ---------- Notes Library (past papers & notes, metadata only) ---------- */
const NOTE_TYPES=["Notes","Past Paper","Assignment","Slides"];
function searchNotes(entries,query){const q=String(query||"").trim().toLowerCase();
 if(!q)return{matches:[...(entries||[])],hashBucket:null,comparisons:0,method:"—"};
 let comparisons=0;const matches=(entries||[]).filter(e=>{comparisons++;
  return [e.title,e.subject,e.type,e.description,e.tags].join(" ").toLowerCase().includes(q)});
 return{matches,hashBucket:topicHashBucket(q),comparisons,method:"Hashing bucket + Linear Search scan"}}
function filterNotes(entries,opts={}){let list=searchNotes(entries,opts.query).matches;
 if(opts.type&&opts.type!=="All")list=list.filter(e=>e.type===opts.type);
 if(opts.subject&&opts.subject!=="All")list=list.filter(e=>e.subject===opts.subject);
 return list}
function sortNotes(entries,mode="newest"){return[...(entries||[])].sort((a,b)=>{
 if(!!b.pinned!==!!a.pinned)return b.pinned?1:-1; // Priority Queue: pinned first
 if(mode==="title")return String(a.title).localeCompare(String(b.title));
 return (Number(b.createdAt)||0)-(Number(a.createdAt)||0)})} // Sorting: newest first
function noteSubjects(entries){return[...new Set((entries||[]).map(e=>e.subject).filter(Boolean))].sort()}
function notesStats(entries){const list=entries||[];const byType={};
 NOTE_TYPES.forEach(t=>byType[t]=list.filter(e=>e.type===t).length);
 return{total:list.length,pinned:list.filter(e=>e.pinned).length,
  subjects:noteSubjects(list).length,byType}}

if(typeof module!=="undefined")module.exports={resolveTheme,NOTE_TYPES,searchNotes,filterNotes,sortNotes,noteSubjects,notesStats,KB_SEED,HashTable,LinkedList,Stack,Queue,PriorityQueue,BST,Graph,bubbleSort,bubbleSortAsc,selectionSort,insertionSort,mergeSort,quickSort,heapSort,SORTS,buildBinaryTree,treeTraversals,treeHeight,treeCount,AVLTree,avlFromArray,linearSearch,binarySearch,matchIntent,campusGraph,tokenize,SAMPLE_OUTLINE,parseOutline,buildRoadmap,generateRoadmap,generateQuiz,nextTopic,roadmapProgress,searchTopics,sortTopicsByDifficulty,topicDifficulty,topicHashBucket,attendanceStats,sortAttendanceByDanger,daysUntil,countdownParts,sortExams,GRADE_SCALE,cgpaCalc,requiredGPA,sortByDueDate,feeSummary,SCHOLARSHIP_STAGES,SCHOLARSHIP_DOCS,scholarshipProgress,dailyQuizQuestions,UNI_LINKS,UNI_FACULTIES,UNI_SCHOLARSHIPS,filterUniversity,filterScholarships};

/* ---------- UI ---------- */
if(typeof document!=="undefined"){
function icon(n){return `<img class="ui-icon" src="assets/icons/${n}.svg" alt="" aria-hidden="true">`}
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{return JSON.parse(localStorage.getItem("unimate-"+k))??d}catch(e){return d}},
 set(k,v){try{localStorage.setItem("unimate-"+k,JSON.stringify(v))}catch(e){}}};
/* light / dark theme: saved choice (localStorage) wins, else system preference */
function currentTheme(){return document.documentElement.dataset.theme==="dark"?"dark":"light"}
function applyTheme(t,persist){document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;
 const b=$("#themeToggle");if(b){b.setAttribute("aria-checked",t==="dark"?"true":"false");b.setAttribute("aria-label",t==="dark"?"Dark mode on, switch to light":"Light mode on, switch to dark")}
 const l=$("#themeLabel");if(l)l.textContent=t==="dark"?"Dark":"Light";
 $$("img.theme-logo").forEach(i=>{const src=t==="dark"?i.dataset.dark:i.dataset.light;if(src&&!i.src.endsWith(src))i.src=src});
 if(persist)store.set("theme",t)}
applyTheme(currentTheme(),false);
if($("#themeToggle"))$("#themeToggle").onclick=()=>applyTheme(currentTheme()==="dark"?"light":"dark",true);
if(window.matchMedia)matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",e=>{
 if(store.get("theme",null)==null)applyTheme(e.matches?"dark":"light",false)});
let kb=[...KB_SEED,...store.get("addedKb",[])];
const savedPop=store.get("popularity",{});kb.forEach(k=>{if(savedPop[k.id]!=null)k.popularity=savedPop[k.id]});
let tickets=store.get("tickets",[{id:1,text:"Fee challan not showing on portal",priority:"urgent",status:"open"},
 {id:2,text:"Need bonafide certificate urgently",priority:"normal",status:"open"}]);
let stats=store.get("stats",{asked:0,answered:0,fallback:0});
const hash=new HashTable(16), topicBST=new BST(), messagesLL=new LinkedList(), contextStack=new Stack(),
 incomingQ=new Queue(), ticketPQ=new PriorityQueue(), campus=campusGraph();
let lastIntent=null,lastScore=0;
function indexKB(){hash.buckets=Array.from({length:16},()=>[]);hash.count=0;topicBST.root=null;
 const topics=[...new Set(kb.map(k=>k.topic))].sort();
 // insert median-first for a balanced BST
 (function ins(a){if(!a.length)return;const m=a.length>>1;topicBST.insert(a[m],kb.filter(k=>k.topic===a[m]));ins(a.slice(0,m));ins(a.slice(m+1))})(topics);
 kb.forEach(item=>item.keywords.forEach(kw=>tokenize(kw).forEach(t=>hash.put(t,item.id))));}
indexKB();
function rebuildTicketPQ(){ticketPQ.items=[];tickets.filter(t=>t.status==="open").forEach(t=>ticketPQ.enqueue(t,t.priority==="urgent"?1:2))}
rebuildTicketPQ();
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function saveAll(){store.set("tickets",tickets);store.set("stats",stats);
 store.set("popularity",Object.fromEntries(kb.map(k=>[k.id,k.popularity])))}
function saveChat(){store.set("chat-history",messagesLL.toArray().slice(-100)
 .map(m=>({role:m.role,text:m.text,meta:m.meta||""})))}
/* ---------- Backup export / import (all UniMate data) ---------- */
function collectBackup(){saveAll();saveChat();
 try{seedTools();seedLibrary()}catch(e){}
 try{saveRoadmap()}catch(e){}
 const data={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);
  if(k&&k.startsWith("unimate-")){try{data[k]=JSON.parse(localStorage.getItem(k))}
   catch(e){data[k]=localStorage.getItem(k)}}}
 return{app:"UniMate",version:1,exportedAt:new Date().toISOString(),data}}
function exportBackup(){const blob=new Blob([JSON.stringify(collectBackup(),null,2)],
  {type:"application/json"});const a=document.createElement("a");
 a.href=URL.createObjectURL(blob);
 a.download="UniMate-Backup-"+new Date().toISOString().slice(0,10)+".json";
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),2000);
 toast("Backup downloaded 💾 Keep this file safe")}
function importBackup(file){if(!file)return;const r=new FileReader();
 r.onload=()=>{try{const parsed=JSON.parse(r.result);
   const data=parsed&&parsed.data?parsed.data:parsed;
   if(!data||typeof data!=="object"||Array.isArray(data))throw new Error("bad");
   const keys=Object.keys(data).filter(k=>k.startsWith("unimate-"));
   if(!keys.length)throw new Error("empty");
   if(!confirm("Import this backup? It will replace the UniMate data saved in this browser."))return;
   keys.forEach(k=>localStorage.setItem(k,JSON.stringify(data[k])));
   toast("Backup imported ✅ Reloading…");setTimeout(()=>location.reload(),700);
  }catch(e){toast("That file is not a valid UniMate backup ❌")}};
 r.readAsText(file)}
function backupCard(prefix){return `<div class="card" style="margin-bottom:16px">
 <h3>${icon("settings")} Backup — your data stays saved</h3>
 <p class="muted">Everything you enter (attendance, CGPA, notes, roadmap, tickets and chat)
 is auto-saved in this browser, so closing and reopening UniMate does not delete it.
 Download a backup file to move your data to another device or browser, or to keep it safe
 if browser data is ever cleared.</p>
 <div class="controls"><button class="btn primary" id="${prefix}Export" type="button">⬇ Export Backup</button>
 <label class="btn" for="${prefix}Import" style="cursor:pointer">⬆ Import Backup</label>
 <input type="file" id="${prefix}Import" accept="application/json,.json" hidden></div></div>`}
function wireBackup(prefix){const ex=$("#"+prefix+"Export"),im=$("#"+prefix+"Import");
 if(ex)ex.onclick=exportBackup;
 if(im)im.onchange=()=>{importBackup(im.files[0]);im.value=""}}
/* navigation */
const TITLES={chat:["Chat Assistant","Ask in English or Roman Urdu — fees, admission, timetable, exams…"],
 dashboard:["Dashboard","Live helpdesk statistics and ticket queue"],lab:["DSA Lab","Every data structure, visual and working"],
 kb:["Knowledge Base","Search FAQs or teach UniMate a new answer"],roadmap:["Study Roadmap","Paste your outline — week-by-week plan, quizzes and short questions"],tools:["Student Tools","Attendance, exam countdown, CGPA, fee challans, scholarships and daily quiz"],uni:["University Info","Departments, scholarships, announcements and contact — from the official website"],library:["Notes Library","Your notes, past papers, assignments and slides — searchable in one place"],about:["About Project","Problem, DSA mapping and complexity"]};
function show(view){$$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view));
 $$("#nav button").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 $("#viewTitle").textContent=TITLES[view][0];$("#viewSub").textContent=TITLES[view][1];
 $("#sidebar").classList.remove("open");
 if(view==="dashboard")renderDashboard();if(view==="lab")renderLab();if(view==="kb")renderKB();if(view==="roadmap")renderRoadmap();if(view==="tools")renderTools();if(view==="library")renderLibrary();if(view==="uni")renderUni();if(view==="about")renderAbout();}
$("#nav").addEventListener("click",e=>{const b=e.target.closest("button[data-view]");if(b)show(b.dataset.view)});
$("#menuBtn").onclick=()=>$("#sidebar").classList.toggle("open");
$("#collapseBtn").onclick=()=>$("#sidebar").classList.toggle("collapsed");
/* chat */
function addMessage(role,text,meta="",persist=true){messagesLL.append({role,text,meta});if(persist)saveChat();const d=document.createElement("div");
 d.className="msg "+role;d.innerHTML=esc(text)+(meta?`<span class="meta">${esc(meta)}</span>`:"");
 $("#messages").appendChild(d);$("#messages").scrollTop=1e9;renderPanel();return d}
function chips(el,items,cls=""){el.innerHTML=items.map(i=>`<button type="button" class="chip ${cls}" data-q="${esc(i)}">${esc(i)}</button>`).join("")}
function refreshChips(){const top=bubbleSort(kb,k=>k.popularity).sorted.slice(0,6);
 chips($("#quickChips"),top.map(k=>k.question));
 chips($("#topicChips"),[...new Set(kb.map(k=>k.topic))],"topic")}
$("#quickChips").onclick=e=>{const b=e.target.closest("[data-q]");if(b)ask(b.dataset.q)};
$("#topicChips").onclick=e=>{const b=e.target.closest("[data-q]");if(!b)return;const topic=b.dataset.q;
 contextStack.push(topic);const qs=kb.filter(k=>k.topic===topic).slice(0,4);
 addMessage("bot",`Topic selected: ${topic}\nTap a question below or type your own.`,"Tree → category node: "+topic);
 chips($("#quickChips"),qs.map(k=>k.question));renderPanel()};
function routeAnswer(q){const low=q.toLowerCase();if(!/(route|rasta|reach|shortest|directions)/.test(low))return null;
 const found=CAMPUS.filter(c=>low.includes(c.toLowerCase().replace("main ",""))||low.includes(c.toLowerCase()));
 const from=found[0]||"Main Gate",to=found.find(c=>c!==from)||"Library";
 const r=campus.dijkstra(from,to);
 return{text:`Shortest route (Dijkstra):\n${r.path.join(" → ")}\nTotal walking time ≈ ${r.cost} minutes.`,
  meta:`Graph · Dijkstra ${from} → ${to} · cost ${r.cost}`}}
function ask(raw){const q=String(raw||"").trim();if(!q){toast("Please type a question first 🙂");return}
 if(q.length>300){toast("Question too long (max 300 characters)");return}
 incomingQ.enqueue(q);addMessage("user",q);$("#chatInput").value="";
 const typing=document.createElement("div");typing.className="msg bot typing";typing.innerHTML="<i></i><i></i><i></i>";
 $("#messages").appendChild(typing);$("#messages").scrollTop=1e9;renderPanel();
 setTimeout(()=>{typing.remove();incomingQ.dequeue();stats.asked++;
  const route=routeAnswer(q);
  if(route){stats.answered++;addMessage("bot",route.text,route.meta);lastIntent={topic:"Campus Guide"};saveAll();renderPanel();return}
  const{intent,score}=matchIntent(kb,hash,q);lastScore=score;
  if(intent&&score>=2){stats.answered++;intent.popularity++;lastIntent=intent;contextStack.push(intent.topic);
   addMessage("bot",intent.answer,`Hash lookup → intent "${intent.id}" · score ${score} · topic ${intent.topic}`);
   const rel=(RELATED[intent.topic]||[]).flatMap(t=>kb.filter(k=>k.topic===t).slice(0,2));
   chips($("#quickChips"),rel.map(k=>k.question));
  }else{stats.fallback++;lastIntent=null;
   const id=Math.max(0,...tickets.map(t=>t.id))+1;
   const urgent=/(urgent|emergency|jaldi|foran)/i.test(q);
   tickets.push({id,text:q,priority:urgent?"urgent":"normal",status:"open"});rebuildTicketPQ();
   addMessage("bot",`Sorry, I do not have an answer to that question yet. 🙏\nI have created ticket #${id} for you (${urgent?"URGENT":"normal"} priority) — the admin will process it from the Dashboard.\nTry asking about fees, admission, timetable, exams, library, hostel or transport.`,
    `Fallback → Priority Queue ticket #${id}`);refreshChips()}
  saveAll();renderPanel()},750)}
$("#composer").onsubmit=e=>{e.preventDefault();ask($("#chatInput").value)};
$("#undoBtn").onclick=()=>{ // stack + linked-list undo: remove last user+bot pair
 let removed=0;const box=$("#messages");
 while(messagesLL.length&&removed<2){const v=messagesLL.removeLast();if(box.lastChild)box.removeChild(box.lastChild);removed++;
  if(v&&v.role==="user")break}
 contextStack.pop();saveChat();toast("Last question undone (Stack pop + Linked List remove)");renderPanel()};
$("#clearBtn").onclick=()=>{while(messagesLL.length)messagesLL.removeLast();$("#messages").innerHTML="";saveChat();
 contextStack.items=[];greet();refreshChips();renderPanel()};
function greet(){addMessage("bot","Assalam-o-Alaikum! 👋 I am UniMate — the University of Layyah student helpdesk assistant.\nAsk me about fees, admission, timetable, exams, library, hostel or transport — in English or Roman Urdu.","Array of quick replies loaded below ↓")}
/* live DSA panel */
function nodes(items,cls=""){return items.length?`<div class="node-row">${items.map((i,x)=>
 `${x?'<span class="arrow">→</span>':""}<span class="node ${cls}">${esc(i)}</span>`).join("")}</div>`:'<span class="muted">empty</span>'}
function renderPanel(){const msgs=messagesLL.toArray();
 $("#livePanel").innerHTML=`
 <div class="panel-block"><h4>${icon("chat")} Linked List · messages (${messagesLL.length})</h4>${nodes(msgs.slice(-5).map(m=>(m.role==="user"?"🧑 ":"🤖 ")+m.text.slice(0,18)+"…"))}</div>
 <div class="panel-block"><h4>${icon("notes-library")} Stack · context (TOP →)</h4>${nodes([...contextStack.items].reverse().slice(0,4),"orange")}</div>
 <div class="panel-block"><h4>${icon("student-tools")} Queue · incoming questions</h4>${nodes(incomingQ.items.map(q=>q.slice(0,20)),"light")}
 <h4 style="margin-top:10px">🎫 Priority Queue · open tickets</h4>${nodes(ticketPQ.items.map(x=>"#"+x.v.id+" "+x.v.priority),"green")}</div>
 <div class="panel-block"><h4>#️⃣ Hash Table · keyword → intent</h4>
 <p class="muted" style="margin:0">Buckets 16 · keys ${hash.count} · collisions ${hash.collisions()} (chaining) · load factor ${hash.loadFactor()}</p>
 ${lastIntent?`<p class="muted">Last match: <b>${esc(lastIntent.topic)}</b> · score ${lastScore}</p>`:""}</div>
 <div class="panel-block"><h4>${icon("dsa-lab")} BST · topics (inorder)</h4>${nodes(topicBST.inorder().slice(0,6),"light")}</div>
 <div class="panel-block"><h4>${icon("dsa-lab")} Graph · related topics (BFS)</h4>${nodes(lastIntent?RELATED[lastIntent.topic]||[]:["Ask something first"],"green")}</div>`}
/* dashboard */
function renderDashboard(){const open=tickets.filter(t=>t.status==="open");
 const top=bubbleSort(kb,k=>k.popularity).sorted.slice(0,6),max=top[0].popularity;
 $("#dashboard").innerHTML=`<div class="grid stats">
 ${[["Questions asked",stats.asked],["Answered instantly",stats.answered],["Fallback tickets",stats.fallback],
    ["Open tickets",open.length],["Knowledge base Q&As",kb.length],["Hash load factor",hash.loadFactor()]]
   .map(s=>`<div class="card stat"><b>${s[1]}</b><span>${s[0]}</span></div>`).join("")}</div>
 <div class="grid two" style="margin-top:16px">
 <div class="card"><h3>${icon("dashboard")} Most popular questions (Array + Bubble Sort)</h3>
 ${top.map(k=>`<div class="bar-row"><span>${esc(k.question.slice(0,26))}…</span><div class="bar"><i style="width:${Math.round(k.popularity/max*100)}%"></i></div><b>${k.popularity}</b></div>`).join("")}</div>
 <div class="card"><h3>${icon("fee")} Admin ticket queue (Priority Queue)</h3>
 <table><tr><th>#</th><th>Ticket</th><th>Priority</th><th>Status</th></tr>
 ${tickets.map(t=>`<tr><td>${t.id}</td><td>${esc(t.text)}</td><td><span class="tag ${t.priority}">${t.priority}</span></td>
 <td><span class="tag ${t.status==="resolved"?"done":"normal"}">${t.status}</span></td></tr>`).join("")||'<tr><td colspan="4">No tickets</td></tr>'}</table>
 <div class="controls"><button class="btn primary" id="processTicket">▶ Process next ticket (dequeue)</button>
 <button class="btn" id="addUrgent">+ Urgent ticket</button></div><div class="output" id="ticketOut">Urgent tickets dequeue first — that is the Priority Queue at work.</div></div></div>`;
 $("#processTicket").onclick=()=>{const t=ticketPQ.dequeue();
  if(!t){$("#ticketOut").textContent="Queue empty — all tickets resolved 🎉";return}
  t.status="resolved";saveAll();renderDashboard();renderPanel();
  $("#ticketOut").textContent=`Resolved ticket #${t.id} (${t.priority}): ${t.text}`};
 $("#addUrgent").onclick=()=>{const id=Math.max(0,...tickets.map(t=>t.id))+1;
  tickets.push({id,text:"Urgent: student needs help at helpdesk",priority:"urgent",status:"open"});
  rebuildTicketPQ();saveAll();renderDashboard();renderPanel();toast("Urgent ticket enqueued — it jumps the queue")};}
/* DSA Lab */
function labCard(title,desc,controls,out){return`<div class="card"><h3>${title}</h3><p class="muted">${desc}</p>
 <div class="controls">${controls}</div><div class="output" id="${out}"></div></div>`}
function renderLab(){const topics=topicBST.inorder();
 $("#lab").innerHTML=`<div class="lab-grid">
 ${labCard(icon("dashboard")+" Array + Searching/Sorting","FAQ popularity array. Bubble Sort orders it; Linear vs Binary Search find a topic.",
  `<button class="btn primary" id="labSort">Bubble sort FAQs</button>
   <input id="labSearchIn" placeholder="Topic e.g. Library"><button class="btn" id="labSearch">Search</button>`,"labArrayOut")}
 ${labCard(icon("chat")+" Linked List","Conversation chain with prev/next pointers. Traverse it or remove the tail.",
  `<button class="btn primary" id="labTraverse">Traverse messages</button><button class="btn" id="labRemoveTail">Remove last node</button>`,"labLLout")}
 ${labCard(icon("notes-library")+" Stack (LIFO)","Context / back-navigation stack. Push a topic, pop to go back.",
  `<input id="labStackIn" placeholder="Topic name"><button class="btn primary" id="labPush">Push</button><button class="btn" id="labPop">Pop</button>`,"labStackOut")}
 ${labCard(icon("student-tools")+" Queue + Priority Queue","Incoming questions (FIFO) and urgent tickets first.",
  `<input id="labQin" placeholder="Question / ticket"><button class="btn" id="labEnq">Enqueue</button>
   <button class="btn primary" id="labDeq">Dequeue</button><button class="btn green" id="labUrgent">Urgent ticket</button>`,"labQout")}
 ${labCard(icon("dsa-lab")+" Tree / BST","Topic category BST. Traversals + search with comparison path.",
  `<select id="labTopicSel">${topics.map(t=>`<option>${esc(t)}</option>`).join("")}</select>
   <button class="btn primary" id="labBstSearch">BST search</button><button class="btn" id="labTrav">Traversals</button>`,"labTreeOut")}
 ${labCard(icon("dsa-lab")+" Graph","Campus map + related topics. BFS, DFS and Dijkstra shortest route.",
  `<select id="labFrom">${CAMPUS.map(c=>`<option>${c}</option>`).join("")}</select>
   <select id="labTo">${CAMPUS.map(c=>`<option ${c==="Library"?"selected":""}>${c}</option>`).join("")}</select>
   <button class="btn primary" id="labRoute">Dijkstra route</button><button class="btn" id="labBfs">BFS / DFS</button>`,"labGraphOut")}

 <div class="card" style="grid-column:1/-1"><h3>${icon("dashboard")} Sorting Lab — All 6 Sorting Algorithms</h3>
 <p class="muted">Bubble · Selection · Insertion · Merge · Quick · Heap — choose one, give your own numbers, watch it sort step by step.</p>
 <div class="controls"><select id="sortAlgo">${Object.entries(SORTS).map(([k,v])=>`<option value="${k}">${v.label}</option>`).join("")}</select>
 <input id="sortInput" value="38, 27, 43, 3, 9, 82, 10" style="flex:1;min-width:180px" placeholder="Numbers, comma separated">
 <button class="btn" id="sortRandom">Random</button><button class="btn primary" id="sortRun">▶ Sort</button></div>
 <div class="sort-bars" id="sortBars"></div><div class="output" id="sortOut">Choose an algorithm and press Sort.</div></div>
 <div class="card"><h3>${icon("dsa-lab")} AVL Tree — Self-Balancing (LL / RR / LR / RL)</h3>
 <p class="muted">Insert numbers; balance factor stays −1, 0 or +1. Presets show each rotation case.</p>
 <div class="controls"><input id="avlInput" placeholder="Number e.g. 25" style="width:130px">
 <button class="btn primary" id="avlInsert">Insert</button><button class="btn" id="avlClear">Clear</button></div>
 <div class="controls"><button class="btn" data-avl-preset="LL">LL: 30,20,10</button>
 <button class="btn" data-avl-preset="RR">RR: 10,20,30</button>
 <button class="btn" data-avl-preset="LR">LR: 30,10,20</button>
 <button class="btn" data-avl-preset="RL">RL: 10,30,20</button></div>
 <div id="avlTree" class="tree-svg"></div><div class="output" id="avlOut">Tree empty — insert a number or tap a preset.</div></div>
 <div class="card"><h3>${icon("dsa-lab")} Binary Tree — Traversals</h3>
 <p class="muted">Build from level-order (use null for missing node), then read Inorder / Preorder / Postorder.</p>
 <div class="controls"><input id="btInput" value="1, 2, 3, 4, 5, 6, 7" style="flex:1;min-width:160px">
 <button class="btn primary" id="btBuild">Build tree</button></div>
 <div id="btTree" class="tree-svg"></div><div class="output" id="btOut">Press Build tree.</div></div>
 <div class="card" style="grid-column:1/-1"><h3>#️⃣ Hash Table — keyword → intent (Separate Chaining)</h3>
 <p class="muted">h(keyword) = polynomial hash mod 16 · keys ${hash.count} · collisions ${hash.collisions()} · load factor ${hash.loadFactor()}</p>
 <div class="controls"><input id="labHashIn" placeholder="Keyword e.g. fees"><button class="btn primary" id="labHashBtn">Lookup</button></div>
 <div class="output" id="labHashOut" style="margin-bottom:12px">Type a keyword to see its bucket.</div>
 <div class="buckets">${hash.buckets.map((b,i)=>`<div class="bucket"><b>[${i}]</b> ${b.length?b.map(e=>esc(e.key)).join(" → "):'<span class="muted">empty</span>'}</div>`).join("")}</div></div>
 </div>`;
 const out=(id,t)=>$("#"+id).textContent=t;
 $("#labSort").onclick=()=>{const r=bubbleSort(kb,k=>k.popularity);
  out("labArrayOut",`Comparisons ${r.comparisons} · swaps ${r.swaps}\nTop 5:\n`+r.sorted.slice(0,5).map((k,i)=>`${i+1}. ${k.question} (${k.popularity})`).join("\n"))};
 $("#labSearch").onclick=()=>{const q=$("#labSearchIn").value.trim();if(!q)return toast("Please enter a topic first");
  const li=linearSearch(topics,q),bs=binarySearch(topics,q);
  out("labArrayOut",`Linear search: index ${li} (scanned ${li<0?topics.length:li+1})\nBinary search: index ${bs.index} in ${bs.steps} steps\nSorted topics: ${topics.join(", ")}`)};
 const showLL=()=>out("labLLout",messagesLL.length?messagesLL.traverse().map((m,i)=>`${i} ⇄ [${m.role}] ${m.text.slice(0,60)}`).join("\n")+"\nHEAD → … → TAIL → null":"List empty — chat first!");
 $("#labTraverse").onclick=showLL;showLL();
 $("#labRemoveTail").onclick=()=>{const v=messagesLL.removeLast();saveChat();toast(v?"Tail node removed":"List already empty");showLL();renderPanel()};
 const showStack=()=>out("labStackOut",contextStack.isEmpty()?"Stack empty":[...contextStack.items].reverse().map((s,i)=>`${i===0?"TOP → ":"      "}${s}`).join("\n"));
 $("#labPush").onclick=()=>{const v=$("#labStackIn").value.trim();if(!v)return toast("Please enter a topic");contextStack.push(v);showStack();renderPanel()};
 $("#labPop").onclick=()=>{toast("Popped: "+(contextStack.pop()??"stack empty"));showStack();renderPanel()};showStack();
 const showQ=()=>out("labQout",`Incoming queue (FIFO): ${incomingQ.items.join(" → ")||"empty"}\nTicket priority queue: ${ticketPQ.items.map(x=>"#"+x.v.id+"("+x.v.priority+")").join(" → ")||"empty"}`);
 $("#labEnq").onclick=()=>{const v=$("#labQin").value.trim();if(!v)return toast("Please enter a question");incomingQ.enqueue(v);showQ();renderPanel()};
 $("#labDeq").onclick=()=>{toast("Dequeued: "+(incomingQ.dequeue()??"queue empty"));showQ();renderPanel()};
 $("#labUrgent").onclick=()=>{const id=Math.max(0,...tickets.map(t=>t.id))+1;
  tickets.push({id,text:$("#labQin").value.trim()||"Urgent helpdesk ticket",priority:"urgent",status:"open"});
  rebuildTicketPQ();saveAll();showQ();renderPanel()};showQ();
 $("#labBstSearch").onclick=()=>{const t=$("#labTopicSel").value,r=topicBST.search(t);
  out("labTreeOut",`Search path: ${r.path.join(" → ")}\nFound ${r.found?r.found.length:0} Q&As under "${t}":\n`+(r.found||[]).map(k=>"• "+k.question).join("\n"))};
 $("#labTrav").onclick=()=>out("labTreeOut",`Inorder:   ${topicBST.inorder().join(" → ")}\nPreorder:  ${topicBST.preorder().join(" → ")}\nPostorder: ${topicBST.postorder().join(" → ")}`);
 $("#labRoute").onclick=()=>{const r=campus.dijkstra($("#labFrom").value,$("#labTo").value);
  out("labGraphOut",`Dijkstra shortest path:\n${r.path.join(" → ")}\nTotal ≈ ${r.cost} minutes`)};
 $("#labBfs").onclick=()=>out("labGraphOut",`BFS from Main Gate: ${campus.bfs("Main Gate").join(" → ")}\nDFS from Main Gate: ${campus.dfs("Main Gate").join(" → ")}`);

 /* Sorting Lab */
 const parseNums=str=>String(str).split(/[,\s]+/).map(x=>Number(x)).filter(x=>Number.isFinite(x)).slice(0,24);
 const drawBars=(arr,hi=-1)=>{const max=Math.max(...arr,1);
  $("#sortBars").innerHTML=arr.map((v,i)=>`<div class="sort-bar${i===hi?" hi":""}" style="height:${Math.max(8,Math.round(Math.abs(v)/max*130))}px"><span>${v}</span></div>`).join("")};
 drawBars(parseNums($("#sortInput").value));
 $("#sortRandom").onclick=()=>{const a=Array.from({length:8},()=>Math.floor(Math.random()*90)+5);
  $("#sortInput").value=a.join(", ");drawBars(a);out("sortOut","Random array ready — press Sort.")};
 $("#sortRun").onclick=()=>{const key=$("#sortAlgo").value,algo=SORTS[key],arr=parseNums($("#sortInput").value);
  if(arr.length<2)return toast("Please enter at least 2 numbers");
  const r=algo.fn(arr);let step=0;drawBars(r.steps[0]);
  out("sortOut",`${algo.label} · Complexity: ${algo.complexity}\nInput:  [${arr.join(", ")}]\nSorting…`);
  const timer=setInterval(()=>{step++;
   if(step>=r.steps.length){clearInterval(timer);drawBars(r.sorted);
    out("sortOut",`${algo.label} · Complexity: ${algo.complexity}\nInput:  [${arr.join(", ")}]\nSorted: [${r.sorted.join(", ")}]\nComparisons: ${r.comparisons} · Swaps/moves: ${r.swaps} · Steps shown: ${r.steps.length}\nSteps:\n${r.steps.map(x=>"["+x.join(", ")+"]").join("\n")}`);return}
   drawBars(r.steps[step])},450)};
 /* Tree SVG renderer (shared by AVL + Binary Tree) */
 function treeSVG(root,getVal,getLeft,getRight,extra){
  if(!root)return'<p class="muted">Empty tree</p>';
  let counter=0;const nodes=[],edges=[];
  (function layout(n,depth){if(!n)return null;const left=layout(getLeft(n),depth+1);
   const node={n,x:counter++,y:depth};nodes.push(node);
   const right=layout(getRight(n),depth+1);
   if(left)edges.push([node,left]);if(right)edges.push([node,right]);return node})(root,0);
  const dx=64,dy=74,W=Math.max(320,nodes.length*dx),H=(Math.max(...nodes.map(n=>n.y))+1)*dy+20;
  const px=n=>40+n.x*dx,py=n=>42+n.y*dy;
  return`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="tree diagram">`+
   edges.map(([a,b])=>`<line x1="${px(a)}" y1="${py(a)}" x2="${px(b)}" y2="${py(b)}" style="stroke:var(--color-muted)" stroke-width="2"/>`).join("")+
   nodes.map(({n,x,y})=>`<circle cx="${px({x})}" cy="${py({y})}" r="24" style="fill:var(--color-surface);stroke:var(--color-success)" stroke-width="3"/>
    <text x="${px({x})}" y="${py({y})+5}" text-anchor="middle" font-weight="700" font-size="15" style="fill:var(--color-ink)">${esc(getVal(n))}</text>
    ${extra?`<text x="${px({x})}" y="${py({y})+40}" text-anchor="middle" font-size="11" style="fill:var(--color-primary-dark)">${esc(extra(n))}</text>`:""}`).join("")+"</svg>"}
 /* AVL Lab */
 let avl=new AVLTree();
 const showAVL=msg=>{$("#avlTree").innerHTML=treeSVG(avl.root,n=>n.value,n=>n.left,n=>n.right,n=>"BF "+avl.balance(n));
  out("avlOut",(msg?msg+"\n":"")+`Inorder (sorted): ${avl.inorder().join(" → ")||"empty"}\nPreorder: ${avl.preorder().join(" → ")||"empty"}\nBalanced: ${avl.isBalanced()?"YES ✅":"NO"}\nRotations: ${avl.rotationLog.join(" · ")||"none yet"}`)};
 $("#avlInsert").onclick=()=>{const v=Number($("#avlInput").value);
  if(!Number.isFinite(v)||$("#avlInput").value.trim()==="")return toast("Please enter a number first");
  const rot=avl.insert(v);$("#avlInput").value="";
  showAVL(`Inserted ${v} → rotation: ${rot==="none"?"none needed":rot}`)};
 $$("[data-avl-preset]").forEach(b=>b.onclick=()=>{const seq={LL:[30,20,10],RR:[10,20,30],LR:[30,10,20],RL:[10,30,20]}[b.dataset.avlPreset];
  avl=new AVLTree();seq.forEach(v=>avl.insert(v));
  showAVL(`${b.dataset.avlPreset} preset: insert ${seq.join(", ")} → ${avl.rotationLog.join(" · ")}`)});
 $("#avlClear").onclick=()=>{avl=new AVLTree();showAVL("Tree cleared.")};
 showAVL();
 /* Binary Tree Lab */
 const showBT=()=>{const vals=$("#btInput").value.split(/[,\s]+/).filter(x=>x!=="")
   .map(x=>x.toLowerCase()==="null"?null:(Number.isFinite(Number(x))?Number(x):x));
  if(!vals.length)return toast("Please enter level-order values");
  const root=buildBinaryTree(vals),t=treeTraversals(root);
  $("#btTree").innerHTML=treeSVG(root,n=>n.value,n=>n.left,n=>n.right,null);
  out("btOut",`Nodes: ${treeCount(root)} · Height: ${treeHeight(root)}\nInorder:   ${t.inorder.join(" → ")}\nPreorder:  ${t.preorder.join(" → ")}\nPostorder: ${t.postorder.join(" → ")}`)};
 $("#btBuild").onclick=showBT;showBT();
 $("#labHashBtn").onclick=()=>{const k=$("#labHashIn").value.trim().toLowerCase();if(!k)return toast("Please enter a keyword");
  const ids=hash.get(k);out("labHashOut",`hash("${k}") = bucket ${hash.hash(k)}\nChain: ${hash.buckets[hash.hash(k)].map(e=>e.key).join(" → ")||"empty"}\nIntents: ${ids.join(", ")||"none found"}`)};}
/* Knowledge base */
function renderKB(filter=""){const list=kb.filter(k=>(k.question+k.topic+k.keywords.join(" ")).toLowerCase().includes(filter.toLowerCase()));
 $("#kb").innerHTML=`<div class="grid two">
 <div class="card"><h3>${icon("notes-library")} FAQs (${list.length}/${kb.length}) — Array</h3>
 <div class="controls"><input id="kbFilter" placeholder="Search FAQs…" value="${esc(filter)}" style="flex:1"></div>
 <table><tr><th>Question</th><th>Topic</th><th>Popularity</th></tr>
 ${list.map(k=>`<tr><td>${esc(k.question)}</td><td>${esc(k.topic)}</td><td>${k.popularity}</td></tr>`).join("")}</table></div>
 <div class="card"><h3>${icon("student-tools")} Teach UniMate a new answer</h3>
 <p class="muted">Saving inserts it live into the Array, Hash Table and Topic BST.</p>
 <form class="form" id="kbForm">
 <input name="question" required maxlength="120" placeholder="Question (e.g. Where is the bookshop?)">
 <select name="topic">${[...new Set(kb.map(k=>k.topic))].map(t=>`<option>${esc(t)}</option>`).join("")}</select>
 <input name="keywords" required maxlength="120" placeholder="Keywords, comma separated (bookshop, books, copy)">
 <textarea name="answer" required maxlength="600" rows="4" placeholder="Answer for students…"></textarea>
 <button class="btn primary" type="submit">Add to knowledge base</button></form></div></div>`;
 $("#kbFilter").oninput=e=>renderKB(e.target.value);
 $("#kbForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
  const item={id:"custom-"+Date.now(),topic:f.get("topic"),question:String(f.get("question")).trim(),
   answer:String(f.get("answer")).trim(),keywords:String(f.get("keywords")).split(",").map(s=>s.trim().toLowerCase()).filter(Boolean),popularity:1};
  if(!item.question||!item.answer||!item.keywords.length)return toast("Please fill in all fields");
  kb.push(item);const added=store.get("addedKb",[]);added.push(item);store.set("addedKb",added);
  indexKB();refreshChips();renderKB();renderPanel();toast("New Q&A added to Array + Hash + BST ✅")};}
/* Study Roadmap */
let rmState=store.get("roadmap",{semester:3,subject:"Data Structures",outline:"",completed:[],selected:null});
let rmFilterUnit="all",rmSearch="",rmOrder="roadmap",rmQuizResult=null;
function saveRoadmap(){store.set("roadmap",rmState)}
function rmRoadmap(){return rmState.outline.trim()?
 generateRoadmap(rmState.outline,{semester:rmState.semester,subject:rmState.subject}):null}
function renderRoadmap(){const rm=rmRoadmap();
 const badges=[["Linked List","topics in order"],["Queue","next topic first"],
  ["Stack","revision / back"],["Tree","unit → topics"],["Graph","prerequisites"],
  ["Hashing","topic lookup"],["Searching","find a topic"],["Sorting","by difficulty"]]
  .map(b=>`<span class="rm-badge"><b>${b[0]}</b> ${b[1]}</span>`).join("");
 let body="";
 if(!rm){body=`<div class="card"><h3>${icon("study-roadmap")} Your semester roadmap will appear here</h3>
  <p class="muted">Paste your course outline above (units + topic lines), or click <b>Load sample outline</b> — then <b>Generate Roadmap</b>. Click any topic to view study points, a quiz and short questions.</p></div>`}
 else{const done=new Set(rmState.completed),pct=roadmapProgress(rm.topics,rmState.completed);
  const nxt=nextTopic(rm.topics,rmState.completed);
  const searched=searchTopics(rm.topics,rmSearch);
  let shown=searched.matches.filter(t=>rmFilterUnit==="all"||t.unit===rmFilterUnit);
  if(rmOrder==="difficulty")shown=sortTopicsByDifficulty(shown);
  const sel=rm.topics.find(t=>t.id===rmState.selected)||nxt||rm.topics[0];
  const quiz=sel?generateQuiz(sel.title):null;
  const weekRows=rm.weekPlan.map(w=>{const ts=w.topics.map(id=>rm.topics.find(t=>t.id===id));
   return`<div class="rm-week"><b>Week ${w.week}</b><span>${ts.length?
    ts.map(t=>esc(t.title)).join(" · "):"Revision / buffer 📝"}</span></div>`}).join("");
  body=`
  <div class="card rm-progress"><div class="rm-progress-head">
   <h3>${icon("scholarship")} Semester ${esc(rm.semester)} — ${esc(rm.subject)}</h3>
   <span class="tag ${pct===100?"done":"normal"}">${pct}% complete</span></div>
   <div class="bar rm-bar"><i style="width:${pct}%"></i></div>
   <p class="muted">${rm.topics.length} topics · ${rm.units.length} units · ~${rm.totalDays} study days · 16-week plan
   ${nxt?`· <b>Next topic (Queue front):</b> ${esc(nxt.title)}`:"· 🎉 All topics complete!"}</p>
   <div class="controls"><input id="rmSearch" placeholder="Search topic… (Hashing + Linear Search)" value="${esc(rmSearch)}" style="flex:1">
   <select id="rmUnitFilter"><option value="all">All units (Tree)</option>
   ${rm.units.map(u=>`<option ${rmFilterUnit===u.title?"selected":""}>${esc(u.title)}</option>`).join("")}</select>
   <select id="rmOrder"><option value="roadmap" ${rmOrder==="roadmap"?"selected":""}>Roadmap order (Linked List)</option>
   <option value="difficulty" ${rmOrder==="difficulty"?"selected":""}>Hardest first (Sorting)</option></select></div>
   ${rmSearch?`<p class="muted">Search "${esc(rmSearch)}": ${searched.matches.length} match(es) · hash bucket [${searched.hashBucket}] · ${searched.comparisons} comparisons · ${esc(searched.method)}</p>`:""}
  </div>
  <div class="rm-layout"><div>
   <div class="card"><h3>${icon("exam-countdown")} Week-by-week plan</h3>${weekRows}</div>
   <div class="card" style="margin-top:16px"><h3>${icon("study-roadmap")} Topics (${shown.length})</h3>
   ${shown.map(t=>`<div class="rm-topic ${sel&&t.id===sel.id?"sel":""} ${done.has(t.id)?"done":""}" data-topic="${t.id}">
     <label class="rm-check"><input type="checkbox" data-done="${t.id}" ${done.has(t.id)?"checked":""}></label>
     <div class="rm-topic-main"><b>${t.order}. ${esc(t.title)}</b>
     <small>${esc(t.unit)} · Week ${t.week} · ${t.difficulty} · ~${t.days} days</small></div>
     <span class="tag ${t.difficulty==="Hard"?"urgent":t.difficulty==="Medium"?"normal":"done"}">${t.difficulty}</span>
    </div>`).join("")||'<p class="muted">No topic matches this search/filter.</p>'}
   </div></div>
  ${sel?`<div class="card rm-detail" id="rmDetail"><h3>${icon("pin")} ${esc(sel.title)}</h3>
   <p class="muted">${esc(sel.unit)} · Week ${sel.week} · ${sel.difficulty} · ~${sel.days} days<br>
   <b>Prerequisite (Graph edge):</b> ${esc(sel.prerequisite)}</p>
   <h4>${icon("notes-library")} What to study</h4><ul class="rm-points">${quiz.studyPoints.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>
   <h4>${icon("notes-library")} Quiz — check yourself</h4>
   <form id="rmQuizForm">${quiz.mcqs.map((m,i)=>`<div class="rm-q"><b>Q${i+1}. ${esc(m.q)}</b>
    ${m.options.map((o,j)=>`<label class="rm-opt ${rmQuizResult?(j===m.answer?"correct":(rmQuizResult.answers[i]===j?"wrong":"")):""}">
     <input type="radio" name="q${i}" value="${j}" ${rmQuizResult&&rmQuizResult.answers[i]===j?"checked":""}> ${esc(o)}</label>`).join("")}
    ${rmQuizResult?`<small class="muted">${esc(m.why)}</small>`:""}</div>`).join("")}
   <div class="controls"><button class="btn primary" type="submit">Check answers</button>
   ${rmQuizResult?`<span class="tag ${rmQuizResult.score===quiz.mcqs.length?"done":"normal"}">Score: ${rmQuizResult.score}/${quiz.mcqs.length}</span>`:""}</div></form>
   <h4>✍️ Short questions (exam style)</h4>
   <ol class="rm-points">${quiz.shortQuestions.map(q=>`<li>${esc(q)}</li>`).join("")}</ol>
   <label class="rm-complete"><input type="checkbox" data-done="${sel.id}" ${done.has(sel.id)?"checked":""}>
    Mark this topic complete ✅</label>
  </div>`:""}
  </div>`}
 $("#roadmap").innerHTML=`
 <div class="card"><h3>${icon("study-roadmap")} Study Roadmap — your full-semester plan from an outline</h3>
 <p class="muted">Paste your semester course outline. UniMate breaks it into units and topics
 and builds a week-by-week roadmap with study points, a quiz and short questions for every topic.
 <span class="muted">(Smart local engine — AI-API-ready; no live AI API is called yet.)</span></p>
 <div class="rm-badges">${badges}</div>
 <div class="controls">
  <select id="rmSemester">${[1,2,3,4,5,6,7,8].map(s=>
   `<option value="${s}" ${+rmState.semester===s?"selected":""}>Semester ${s}</option>`).join("")}</select>
  <input id="rmSubject" placeholder="Subject name" value="${esc(rmState.subject)}" style="flex:1">
 </div>
 <textarea id="rmOutline" rows="9" class="rm-textarea"
  placeholder="Unit 1: Foundations&#10;Arrays and Complexity&#10;Linked List&#10;Stack&#10;Unit 2: Trees&#10;Binary Tree and Traversals&#10;AVL Tree and Rotations">${esc(rmState.outline)}</textarea>
 <div class="controls">
  <button class="btn" id="rmSample">Load sample outline (Data Structures)</button>
  <button class="btn primary" id="rmGenerate">${icon("study-roadmap")} Generate Roadmap</button>
  <button class="btn ghost" id="rmReset">Reset progress</button>
 </div></div>
 <div style="margin-top:16px">${body}</div>`;
 ["#rmSemester","#rmSubject","#rmOutline"].forEach(sel=>{const el=$(sel);
  if(el)el.addEventListener("input",()=>{rmState.semester=+$("#rmSemester").value;
   rmState.subject=$("#rmSubject").value;rmState.outline=$("#rmOutline").value;saveRoadmap()})});
 const readForm=()=>{rmState.semester=+$("#rmSemester").value;
  rmState.subject=$("#rmSubject").value.trim()||"My Subject";
  rmState.outline=$("#rmOutline").value};
 $("#rmSample").onclick=()=>{rmState.semester=3;rmState.subject="Data Structures";
  rmState.outline=SAMPLE_OUTLINE;rmState.completed=[];rmState.selected=null;rmQuizResult=null;
  saveRoadmap();renderRoadmap();toast("Sample outline loaded — now click Generate 🗺️")};
 $("#rmGenerate").onclick=()=>{readForm();
  if(!rmState.outline.trim())return toast("Please paste an outline or load the sample first");
  const r=generateRoadmap(rmState.outline,{semester:rmState.semester,subject:rmState.subject});
  if(!r.topics.length)return toast("No topics found in the outline — please write one topic per line");
  rmState.selected=r.topics[0].id;rmQuizResult=null;saveRoadmap();renderRoadmap();
  toast(`Roadmap ready: ${r.topics.length} topics, 16 weeks 🎓`)};
 $("#rmReset").onclick=()=>{rmState.completed=[];rmQuizResult=null;saveRoadmap();renderRoadmap();toast("Progress reset")};
 const searchEl=$("#rmSearch");
 if(searchEl){searchEl.oninput=e=>{rmSearch=e.target.value;const pos=e.target.selectionStart;
   renderRoadmap();const el=$("#rmSearch");el.focus();el.setSelectionRange(pos,pos)};
  $("#rmUnitFilter").onchange=e=>{rmFilterUnit=e.target.value;renderRoadmap()};
  $("#rmOrder").onchange=e=>{rmOrder=e.target.value;renderRoadmap()}}
 $$("#roadmap [data-topic]").forEach(el=>el.onclick=e=>{
  if(e.target.matches("input"))return;
  rmState.selected=el.dataset.topic;rmQuizResult=null;saveRoadmap();renderRoadmap();
  const d=$("#rmDetail");if(d&&window.innerWidth<980)d.scrollIntoView({behavior:"smooth"})});
 $$("#roadmap [data-done]").forEach(cb=>cb.onchange=()=>{
  const id=cb.dataset.done,s=new Set(rmState.completed);
  cb.checked?s.add(id):s.delete(id);rmState.completed=[...s];saveRoadmap();renderRoadmap();
  toast(cb.checked?"Topic complete ✅ Well done!":"Topic reopened")});
 const qf=$("#rmQuizForm");
 if(qf)qf.onsubmit=e=>{e.preventDefault();const rm2=rmRoadmap();
  const sel2=rm2.topics.find(t=>t.id===rmState.selected)||nextTopic(rm2.topics,rmState.completed)||rm2.topics[0];
  const quiz2=generateQuiz(sel2.title);const fd=new FormData(qf);
  const answers=quiz2.mcqs.map((m,i)=>{const v=fd.get("q"+i);return v===null?-1:+v});
  if(answers.includes(-1))return toast("Please answer all questions");
  const score=answers.filter((a,i)=>a===quiz2.mcqs[i].answer).length;
  rmQuizResult={answers,score};renderRoadmap();
  toast(score===quiz2.mcqs.length?"Full marks! 🎉":"Score: "+score+"/"+quiz2.mcqs.length+" — please review the explanations")};
}
/* Student Tools */
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const relDate=days=>{const d=new Date();d.setDate(d.getDate()+days);
 return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const fmtDate=s=>{const d=parseDateTime(s);return d?d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}):s||"—"};
const money=n=>"PKR "+Number(n||0).toLocaleString("en-PK");
function seedTools(){
 let att=store.get("tools-attendance-v2",null);
 if(att===null){att=[
  {id:uid(),subject:"Subject 1 (example)",total:40,present:34},
  {id:uid(),subject:"Subject 2 (example)",total:30,present:23},
  {id:uid(),subject:"Subject 3 (example)",total:30,present:21}];
  store.set("tools-attendance-v2",att)}
 let exams=store.get("tools-exams-v2",null);
 if(exams===null){exams=[
  {id:uid(),subject:"Midterm — Subject 1 (example)",date:relDate(3),time:"09:00",venue:"Exam Hall"},
  {id:uid(),subject:"Midterm — Subject 2 (example)",date:relDate(5),time:"09:00",venue:"Exam Hall"},
  {id:uid(),subject:"Final — Subject 3 (example)",date:relDate(8),time:"12:00",venue:"Exam Hall"}];
  store.set("tools-exams-v2",exams)}
 let cgpa=store.get("tools-cgpa",null);
 if(cgpa===null){cgpa={entries:[{id:uid(),label:"Semester 1",credits:17,gpa:3.2},
  {id:uid(),label:"Semester 2",credits:18,gpa:3.4}],target:3.5,nextCredits:18};
  store.set("tools-cgpa",cgpa)}
 let fees=store.get("tools-fees-v2",null);
 if(fees===null){fees=[
  {id:uid(),title:"Current Semester Fee Challan (example)",amount:25000,dueDate:relDate(10),paid:false},
  {id:uid(),title:"Previous Semester Fee Challan (example)",amount:24000,dueDate:relDate(-30),paid:true}];
  store.set("tools-fees-v2",fees)}
 let sch=store.get("tools-scholarships",null);
 if(sch===null){sch=[{id:uid(),name:"Honhaar Scholarship",stage:1,deadline:relDate(14),
  docs:{"CNIC copy":true,"Transcript / DMC":true,"Domicile":true}}];
  store.set("tools-scholarships",sch)}
 return{att,exams,cgpa,fees,sch}}
let attDangerFirst=false;
const savedQuiz=store.get("daily-quiz",null);
let dailyQuiz=savedQuiz&&savedQuiz.questions?savedQuiz.questions:null,
 dailyQuizResult=savedQuiz?savedQuiz.result:null;
function saveQuiz(){store.set("daily-quiz",{questions:dailyQuiz,result:dailyQuizResult})}
function toolBadge(t){return`<span class="rm-badge">${icon("settings")} ${t}</span>`}
function renderTools(){const T=seedTools();
 const attList=attDangerFirst?sortAttendanceByDanger(T.att):T.att;
 const examList=sortExams(T.exams);const now=new Date();
 const nextExam=examList.find(e=>parseDateTime(e.date,e.time)>now);
 const cg=cgpaCalc(T.cgpa.entries);
 const req=requiredGPA(cg.cgpa,cg.credits,T.cgpa.target,T.cgpa.nextCredits);
 const fee=feeSummary(T.fees);const feeList=sortByDueDate(T.fees);
 if(!dailyQuiz){dailyQuiz=dailyQuizQuestions(5);saveQuiz()}
 $("#tools").innerHTML=`
 <div class="rm-badges">${toolBadge("Attendance = Sorting + Array")}${toolBadge("Exams = Priority Queue")}
 ${toolBadge("Fees = Queue by due date")}${toolBadge("Scholarship = Linked List stages + checklist")}
 ${toolBadge("Daily Quiz = Queue of questions")}</div>
 ${backupCard("tools")}
 <div class="card" style="margin-bottom:16px"><h3>${icon("settings")} Start a New Semester</h3>
  <p class="muted">Clear attendance, exams and roadmap progress when a new semester begins. CGPA history, fee records and scholarships are kept.</p>
  <button class="btn" id="newSemester">Clear all / start new semester</button></div>
 <div class="grid tools-grid">
 <div class="card"><h3>✅ Attendance Tracker</h3>
  <p class="muted">Example subjects are shown — rename each one to your own subject for any semester. Below 75% may make you ineligible for the exam.</p>
  <div class="controls"><button class="btn small" id="attSort">${attDangerFirst?"Original order":"⚠️ Danger first (sort by %)"}</button></div>
  ${attList.map(a=>{const s=attendanceStats(a.total,a.present);return`
   <div class="tool-row ${s.eligible?"":"danger"}">
    <div class="tool-main"><input class="tool-name" data-att-name="${a.id}" value="${esc(a.subject)}" maxlength="60" aria-label="Subject name" title="Rename subject">
     <span class="tag ${s.eligible?"done":"urgent"}">${s.pct}% ${s.eligible?"Eligible ✓":"Below 75% ⚠️"}</span>
     <small>${s.present}/${s.total} present · ${s.eligible?
       (s.canMiss>0?`you may miss ${s.canMiss} more class(es)`:"you cannot miss any more classes"):
       `attend the next ${s.needPresent} class(es) consecutively to reach 75%`}</small>
     <div class="bar"><i style="width:${Math.min(100,s.pct)}%;${s.eligible?"":"background:#b3261e"}"></i></div></div>
    <label class="tool-num">Total<input type="number" min="0" value="${a.total}" data-att-total="${a.id}"></label>
    <label class="tool-num">Present<input type="number" min="0" value="${a.present}" data-att-present="${a.id}"></label>
    <button class="btn small ghost" data-att-del="${a.id}" title="Delete">✕</button></div>`}).join("")||'<p class="muted">No subjects yet — add one below.</p>'}
  <form class="form tool-form" id="attForm"><input name="subject" required maxlength="60" placeholder="Subject name">
   <div class="controls"><input name="total" type="number" min="1" required placeholder="Total classes">
   <input name="present" type="number" min="0" required placeholder="Present">
   <button class="btn primary" type="submit">+ Add subject</button></div></form></div>

 <div class="card"><h3>${icon("exam-countdown")} Exam Countdown</h3>
  <p class="muted">The nearest exam appears first — just like a Priority Queue.</p>
  ${examList.map(e=>{const dt=parseDateTime(e.date,e.time);const c=countdownParts(dt);
   const isNext=nextExam&&e.id===nextExam.id;return`
   <div class="tool-row ${isNext?"next-exam":""} ${c.past?"done-row":""}">
    <div class="tool-main"><b>${esc(e.subject)}</b> ${isNext?'<span class="tag urgent">NEXT EXAM</span>':""}
     ${c.past?'<span class="tag done">Done ✓</span>':""}
     <small>${fmtDate(e.date)} · ${esc(e.time||"")} · ${esc(e.venue||"Venue TBA")}</small>
     <small class="exam-count" data-target="${dt?dt.toISOString():""}">${c.past?"Exam completed":`${c.days} days ${c.hours} hours ${c.minutes} minutes remaining`}</small></div>
    <button class="btn small ghost" data-exam-del="${e.id}" title="Delete">✕</button></div>`}).join("")||'<p class="muted">No exams yet — add them when your date sheet is issued.</p>'}
  <form class="form tool-form" id="examForm"><input name="subject" required maxlength="60" placeholder="Subject">
   <div class="controls"><input name="date" type="date" required><input name="time" type="time" value="09:00">
   <input name="venue" maxlength="60" placeholder="Venue"><button class="btn primary" type="submit">+ Add exam</button></div></form></div>

 <div class="card"><h3>${icon("cgpa")} CGPA Calculator</h3>
  <p class="muted">Enter credit hours and GPA/grade points by semester or subject.</p>
  <div class="tool-big">${cg.cgpa.toFixed(2)} <small>CGPA · ${cg.credits} credit hours</small></div>
  ${T.cgpa.entries.map(e=>`<div class="tool-row"><div class="tool-main"><b>${esc(e.label)}</b>
   <small>${e.credits} credit hours · GPA ${Number(e.gpa).toFixed(2)}</small></div>
   <button class="btn small ghost" data-cgpa-del="${e.id}">✕</button></div>`).join("")}
  <form class="form tool-form" id="cgpaForm"><input name="label" required maxlength="60" placeholder="Semester / Subject name">
   <div class="controls"><input name="credits" type="number" min="1" step="0.5" required placeholder="Credit hours">
   <input name="gpa" type="number" min="0" max="4" step="0.01" required placeholder="GPA (0–4)">
   <button class="btn primary" type="submit">+ Add</button></div></form>
  <h4>${icon("cgpa")} Target CGPA planner</h4>
  <form class="form tool-form" id="targetForm"><div class="controls">
   <label>Target CGPA <input name="target" type="number" min="0" max="4" step="0.01" value="${T.cgpa.target}"></label>
   <label>Next semester credits <input name="nextCredits" type="number" min="1" step="0.5" value="${T.cgpa.nextCredits}"></label>
   <button class="btn green" type="submit">Calculate</button></div></form>
  <div class="output" style="min-height:0">${esc(req.message)}</div>
  <details><summary>Grade scale (please confirm your university scale)</summary>
   <table><tr><th>Grade</th><th>Points</th></tr>
   ${GRADE_SCALE.map(g=>`<tr><td>${g[0]}</td><td>${g[1].toFixed(1)}</td></tr>`).join("")}</table></details></div>

 <div class="card"><h3>${icon("fee")} Fee Challan Tracker</h3>
  <p class="muted">Ordered by due date — the earliest payment appears first (Queue).</p>
  <div class="tool-big">${money(fee.pending)} <small>pending · ${money(fee.paid)} paid${fee.overdue?` · ⚠️ ${fee.overdue} overdue (${money(fee.overdueAmount)})`:""}</small></div>
  ${feeList.map(f=>{const d=daysUntil(f.dueDate,new Date(),"23:59");
   const overdue=!f.paid&&d!==null&&d<0;return`
   <div class="tool-row ${overdue?"danger":""} ${f.paid?"done-row":""}">
    <div class="tool-main"><b>${esc(f.title)}</b>
     <span class="tag ${f.paid?"done":overdue?"urgent":"normal"}">${f.paid?"Paid ✓":overdue?"OVERDUE ⚠️":"Pending"}</span>
     <small>${money(f.amount)} · due ${fmtDate(f.dueDate)}${f.paid?"":d===0?" · due today!":d>0?` · ${d} day(s) remaining`:` · ${-d} day(s) overdue`}</small></div>
    <button class="btn small ${f.paid?"ghost":"green"}" data-fee-toggle="${f.id}">${f.paid?"Undo":"Mark paid"}</button>
    <button class="btn small ghost" data-fee-del="${f.id}">✕</button></div>`}).join("")||'<p class="muted">No challans yet.</p>'}
  <form class="form tool-form" id="feeForm"><input name="title" required maxlength="80" placeholder="Challan title (e.g. Semester 4 Fee)">
   <div class="controls"><input name="amount" type="number" min="0" required placeholder="Amount PKR">
   <input name="dueDate" type="date" required><button class="btn primary" type="submit">+ Add challan</button></div></form></div>

 <div class="card"><h3>${icon("scholarship")} Scholarship Verification</h3>
  <p class="muted">Stage and document checklist — do not enter any CNIC/ID number here; simply tick each document when it is ready.</p>
  ${T.sch.map(s=>{const p=scholarshipProgress(s);
   const d=s.deadline?daysUntil(s.deadline,new Date(),"23:59"):null;return`
   <div class="tool-sch"><div class="rm-progress-head"><b>${esc(s.name)}</b>
    <span class="tag ${p.pct>=100?"done":"normal"}">${p.pct}% complete</span></div>
   <div class="bar rm-bar"><i style="width:${p.pct}%"></i></div>
   <div class="controls"><label>Stage <select data-sch-stage="${s.id}">
    ${SCHOLARSHIP_STAGES.map((st,i)=>`<option value="${i}" ${i===p.stageIdx?"selected":""}>${st}</option>`).join("")}</select></label>
    <label>Deadline <input type="date" value="${esc(s.deadline||"")}" data-sch-deadline="${s.id}"></label>
    <button class="btn small ghost" data-sch-del="${s.id}">✕</button></div>
   ${d!==null&&p.pct<100?`<p class="${d<0?"tool-warn":"muted"}">${d<0?`⚠️ Deadline passed ${-d} day(s) ago — please contact the focal person immediately`:d===0?"⚠️ Deadline is today!":`${d} day(s) remaining until the deadline (${fmtDate(s.deadline)})`}</p>`:""}
   <div class="tool-docs">${SCHOLARSHIP_DOCS.map(doc=>`
    <label class="tool-doc"><input type="checkbox" data-sch-doc="${s.id}" value="${esc(doc)}" ${s.docs&&s.docs[doc]?"checked":""}> ${esc(doc)}</label>`).join("")}</div>
   <p class="muted">👉 Next step: ${esc(p.nextStep)} (${p.docsDone}/${p.docsTotal} documents)</p></div>`}).join("")||'<p class="muted">No scholarships yet — add one below.</p>'}
  <form class="form tool-form" id="schForm"><div class="controls">
   <input name="name" required maxlength="80" placeholder="Scholarship name (e.g. Honhaar)">
   <input name="deadline" type="date"><button class="btn primary" type="submit">+ Add scholarship</button></div></form></div>

 <div class="card"><h3>${icon("notes-library")} Daily Quiz</h3>
  <p class="muted">Five daily questions from the question bank — select your answers and click Check.</p>
  <form id="dailyQuizForm">${dailyQuiz.map((m,i)=>`
   <div class="rm-q"><b>Q${i+1} (${esc(m.topic)}).</b> ${esc(m.q)}
   ${m.options.map((o,j)=>{let cls="";
     if(dailyQuizResult){if(j===m.answer)cls="correct";
      else if(j===dailyQuizResult.answers[i])cls="wrong"}
     return`<label class="rm-opt ${cls}"><input type="radio" name="dq${i}" value="${j}"
      ${dailyQuizResult&&dailyQuizResult.answers[i]===j?"checked":""}> ${esc(o)}</label>`}).join("")}
   ${dailyQuizResult?`<p class="muted">💡 ${esc(m.why)}</p>`:""}</div>`).join("")}
   <div class="controls"><button class="btn primary" type="submit">Check answers</button>
   <button class="btn" type="button" id="newQuiz">New 5 questions</button>
   ${dailyQuizResult?`<b>Score: ${dailyQuizResult.score}/${dailyQuiz.length}</b>`:""}</div></form></div>
 </div>`;
 const save=(k,v)=>store.set(k,v);wireBackup("tools");
 $("#attSort").onclick=()=>{attDangerFirst=!attDangerFirst;renderTools()};
 $$("[data-att-name]").forEach(inp=>inp.onchange=()=>{const a=T.att.find(x=>x.id===inp.dataset.attName);
  if(a){a.subject=inp.value.trim()||a.subject;save("tools-attendance-v2",T.att);renderTools();toast("Subject renamed ✅")}});
 $("#newSemester").onclick=()=>{if(!confirm("Start a new semester? This clears attendance, exams and roadmap progress."))return;
  save("tools-attendance-v2",[]);save("tools-exams-v2",[]);
  rmState.completed=[];rmState.selected=null;saveRoadmap();
  renderTools();toast("New semester started — add your new subjects 🔄")};
 $$("[data-att-name]").forEach(inp=>inp.oninput=()=>{const a=T.att.find(x=>x.id===inp.dataset.attName);
  if(a){a.subject=inp.value;save("tools-attendance-v2",T.att)}});
 $$("[data-att-total],[data-att-present]").forEach(inp=>inp.oninput=()=>{const a=T.att.find(x=>x.id===(inp.dataset.attTotal||inp.dataset.attPresent));if(!a)return;
  if(inp.dataset.attTotal)a.total=Math.max(0,Number(inp.value)||0);else a.present=Math.max(0,Number(inp.value)||0);
  save("tools-attendance-v2",T.att)});
 $$("[data-att-total],[data-att-present]").forEach(inp=>inp.onchange=()=>{
  const id=inp.dataset.attTotal||inp.dataset.attPresent;const a=T.att.find(x=>x.id===id);if(!a)return;
  if(inp.dataset.attTotal)a.total=Math.max(0,Number(inp.value)||0);
  else a.present=Math.max(0,Number(inp.value)||0);
  a.present=Math.min(a.present,a.total);save("tools-attendance-v2",T.att);renderTools()});
 $$("[data-att-del]").forEach(b=>b.onclick=()=>{save("tools-attendance-v2",T.att.filter(x=>x.id!==b.dataset.attDel));renderTools()});
 $("#attForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
  const total=Math.max(1,Number(f.get("total"))||0);
  T.att.push({id:uid(),subject:String(f.get("subject")).trim(),total,
   present:Math.min(total,Math.max(0,Number(f.get("present"))||0))});
  save("tools-attendance-v2",T.att);renderTools();toast("Subject added ✅")};
 $$("[data-exam-del]").forEach(b=>b.onclick=()=>{save("tools-exams-v2",T.exams.filter(x=>x.id!==b.dataset.examDel));renderTools()});
 $("#examForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
  T.exams.push({id:uid(),subject:String(f.get("subject")).trim(),date:f.get("date"),
   time:f.get("time")||"09:00",venue:String(f.get("venue")||"").trim()});
  save("tools-exams-v2",T.exams);renderTools();toast("Exam added 📅")};
 $$("[data-cgpa-del]").forEach(b=>b.onclick=()=>{
  T.cgpa.entries=T.cgpa.entries.filter(x=>x.id!==b.dataset.cgpaDel);save("tools-cgpa",T.cgpa);renderTools()});
 $("#cgpaForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
  T.cgpa.entries.push({id:uid(),label:String(f.get("label")).trim(),
   credits:Math.max(0,Number(f.get("credits"))||0),
   gpa:Math.min(4,Math.max(0,Number(f.get("gpa"))||0))});
  save("tools-cgpa",T.cgpa);renderTools();toast("CGPA updated 🎯")};
 $("#targetForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
  T.cgpa.target=Math.min(4,Math.max(0,Number(f.get("target"))||0));
  T.cgpa.nextCredits=Math.max(0,Number(f.get("nextCredits"))||0);
  save("tools-cgpa",T.cgpa);renderTools()};
 $$("[data-fee-toggle]").forEach(b=>b.onclick=()=>{const f=T.fees.find(x=>x.id===b.dataset.feeToggle);
  if(f){f.paid=!f.paid;save("tools-fees-v2",T.fees);renderTools()}});
 $$("[data-fee-del]").forEach(b=>b.onclick=()=>{save("tools-fees-v2",T.fees.filter(x=>x.id!==b.dataset.feeDel));renderTools()});
 $("#feeForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
  T.fees.push({id:uid(),title:String(f.get("title")).trim(),
   amount:Math.max(0,Number(f.get("amount"))||0),dueDate:f.get("dueDate"),paid:false});
  save("tools-fees-v2",T.fees);renderTools();toast("Challan added 💰")};
 $$("[data-sch-stage]").forEach(sel=>sel.onchange=()=>{const s=T.sch.find(x=>x.id===sel.dataset.schStage);
  if(s){s.stage=Number(sel.value);save("tools-scholarships",T.sch);renderTools()}});
 $$("[data-sch-deadline]").forEach(inp=>inp.onchange=()=>{const s=T.sch.find(x=>x.id===inp.dataset.schDeadline);
  if(s){s.deadline=inp.value;save("tools-scholarships",T.sch);renderTools()}});
 $$("[data-sch-doc]").forEach(cb=>cb.onchange=()=>{const s=T.sch.find(x=>x.id===cb.dataset.schDoc);
  if(s){s.docs=s.docs||{};s.docs[cb.value]=cb.checked;save("tools-scholarships",T.sch);renderTools()}});
 $$("[data-sch-del]").forEach(b=>b.onclick=()=>{save("tools-scholarships",T.sch.filter(x=>x.id!==b.dataset.schDel));renderTools()});
 $("#schForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
  T.sch.push({id:uid(),name:String(f.get("name")).trim(),stage:0,deadline:f.get("deadline")||"",docs:{}});
  save("tools-scholarships",T.sch);renderTools();toast("Scholarship added 🎓")};
 $("#dailyQuizForm").onsubmit=e=>{e.preventDefault();const fd=new FormData(e.target);
  const answers=dailyQuiz.map((_,i)=>{const v=fd.get("dq"+i);return v===null?-1:Number(v)});
  if(answers.includes(-1))return toast("Please answer all questions");
  const score=answers.filter((a,i)=>a===dailyQuiz[i].answer).length;
  dailyQuizResult={answers,score};saveQuiz();renderTools();
  toast(score===dailyQuiz.length?"Full marks! 🎉":"Score: "+score+"/"+dailyQuiz.length)};
 $("#newQuiz").onclick=()=>{dailyQuiz=dailyQuizQuestions(5);dailyQuizResult=null;saveQuiz();renderTools()};}
setInterval(()=>{$$(".exam-count").forEach(el=>{if(!el.dataset.target)return;
 const c=countdownParts(new Date(el.dataset.target));
 el.textContent=c.past?"Exam completed":`${c.days} days ${c.hours} hours ${c.minutes} minutes remaining`})},60000);

/* University Info */
let uniQuery="";

/* Notes Library */
let libQuery="",libType="All",libSubject="All",libSort="newest";
function seedLibrary(){let list=store.get("notes-library-v1",null);
 if(list===null){const now=Date.now();list=[
  {id:uid(),title:"Example: Chapter 1 Notes",subject:"Subject 1 (example)",type:"Notes",semester:1,
   link:"",fileName:"chapter-1-notes.pdf",fileSize:245760,description:"Example entry — rename it or delete it and add your own notes.",
   tags:"chapter 1, revision",pinned:true,createdAt:now-86400000*2},
  {id:uid(),title:"Example: Midterm Past Paper",subject:"Subject 2 (example)",type:"Past Paper",semester:2,
   link:"",fileName:"midterm-past-paper.pdf",fileSize:512000,description:"Example past paper entry for exam practice.",
   tags:"midterm, past paper, practice",pinned:false,createdAt:now-86400000},
  {id:uid(),title:"Example: Assignment Brief",subject:"Subject 1 (example)",type:"Assignment",semester:1,
   link:"",fileName:"",fileSize:0,description:"Example assignment entry — add the link or file name of your own assignment.",
   tags:"assignment, deadline",pinned:false,createdAt:now-3600000},
  {id:uid(),title:"Example: Lecture Slides",subject:"Subject 3 (example)",type:"Slides",semester:3,
   link:"",fileName:"lecture-slides.pptx",fileSize:1048576,description:"Example slides entry.",
   tags:"slides, lecture",pinned:false,createdAt:now}];
  store.set("notes-library-v1",list)}
 return list}
const fmtSize=n=>{n=Number(n)||0;if(!n)return"";if(n<1024)return n+" B";
 if(n<1048576)return Math.round(n/1024)+" KB";return (n/1048576).toFixed(1)+" MB"};
function renderLibrary(){const list=seedLibrary();const stats=notesStats(list);
 const searched=searchNotes(list,libQuery);
 const visible=sortNotes(filterNotes(list,{query:libQuery,type:libType,subject:libSubject}),libSort);
 const subjects=noteSubjects(list);
 const typeIcon={"Notes":"notes-library","Past Paper":"fee","Assignment":"pin","Slides":"dashboard"};
 $("#library").innerHTML=`
 <div class="rm-badges">${toolBadge("Storage = Array (localStorage)")}${toolBadge("Search = Hashing + Linear Search")}
 ${toolBadge("Order = Sorting (newest / title A–Z)")}${toolBadge("Pinned favourites = Priority Queue")}</div>
 <div class="grid stats" style="margin-bottom:16px">
  <div class="card stat"><b>${stats.total}</b><span>Total entries</span></div>
  <div class="card stat"><b>${stats.pinned}</b><span>${icon("pin")} Pinned favourites</span></div>
  <div class="card stat"><b>${stats.subjects}</b><span>Subjects</span></div>
  <div class="card stat"><b>${stats.byType["Past Paper"]}</b><span>Past papers</span></div>
 </div>
 <div class="grid two lib-grid">
 <div class="card"><h3>${icon("student-tools")} Add to Library</h3>
  <p class="muted">Save the details of your notes and past papers. Only the link or file name and size are stored on this device — no file is uploaded.</p>
  <form class="form" id="libForm">
   <input name="title" required maxlength="90" placeholder="Title — e.g. Chapter 4 Notes">
   <input name="subject" required maxlength="60" placeholder="Subject — type your own subject name">
   <div class="controls" style="margin:0">
    <select name="type" aria-label="Type">${NOTE_TYPES.map(t=>`<option>${t}</option>`).join("")}</select>
    <select name="semester" aria-label="Semester">${[1,2,3,4,5,6,7,8].map(n=>`<option value="${n}">Semester ${n}</option>`).join("")}</select>
   </div>
   <input name="link" maxlength="300" placeholder="Link (optional) — paste a Drive / website link">
   <label class="muted">Or pick a file to note its name &amp; size (not uploaded)
    <input type="file" id="libFile" style="display:block;margin-top:6px"></label>
   <p class="muted" id="libFileInfo"></p>
   <input name="tags" maxlength="120" placeholder="Tags — e.g. midterm, chapter 4, important">
   <textarea name="description" rows="2" maxlength="300" placeholder="Short description (optional)"></textarea>
   <button class="btn primary" type="submit">${icon("notes-library")} Add Entry</button>
  </form></div>
 <div class="card"><h3>${icon("search")} Search &amp; Filter</h3>
  <div class="controls">
   <input id="libSearch" placeholder="Search title, subject or tags…" value="${esc(libQuery)}" style="flex:1;min-width:180px">
   <select id="libType" aria-label="Filter by type"><option>All</option>${NOTE_TYPES.map(t=>`<option ${libType===t?"selected":""}>${t}</option>`).join("")}</select>
   <select id="libSubject" aria-label="Filter by subject"><option>All</option>${subjects.map(su=>`<option ${libSubject===su?"selected":""}>${esc(su)}</option>`).join("")}</select>
   <select id="libSort" aria-label="Sort order">
    <option value="newest" ${libSort==="newest"?"selected":""}>Newest first</option>
    <option value="title" ${libSort==="title"?"selected":""}>Title A–Z</option></select>
  </div>
  ${libQuery?`<p class="muted">Search "${esc(libQuery)}": ${searched.matches.length} match(es) · hash bucket [${searched.hashBucket}] · ${searched.comparisons} comparisons · ${esc(searched.method)}</p>`:""}
  <p class="muted">Showing ${visible.length} of ${stats.total} entries · pinned favourites always come first.</p>
  <div>${visible.map(e=>`
   <div class="tool-row ${e.pinned?"next-exam":""}">
    <button class="btn small ghost" data-lib-pin="${e.id}" title="${e.pinned?"Unpin":"Pin as favourite"}">${e.pinned?icon("pin"):"☆"}</button>
    <div class="tool-main"><b>${icon(typeIcon[e.type]||"notes-library")} ${esc(e.title)}</b>
     <span class="tag normal">${esc(e.type)}</span> <span class="tag done">${esc(e.subject)}</span>
     <span class="tag normal">Semester ${esc(e.semester)}</span>
     ${e.description?`<small>${esc(e.description)}</small>`:""}
     <small>${e.link?(/^https?:\/\//i.test(e.link)?`🔗 <a href="${esc(e.link)}" target="_blank" rel="noopener">Open link</a>`:`🔗 ${esc(e.link)}`):""}
     ${e.fileName?` 📎 ${esc(e.fileName)}${e.fileSize?` (${fmtSize(e.fileSize)})`:""}`:""}
     ${e.tags?` · 🏷️ ${esc(e.tags)}`:""} · Added ${fmtDate(new Date(Number(e.createdAt)||Date.now()).toISOString().slice(0,10))}</small></div>
    <button class="btn small ghost" data-lib-del="${e.id}" title="Delete">✕</button>
   </div>`).join("")||'<p class="muted">No entries match — clear the search or add a new entry.</p>'}
  </div></div>
 </div>`;
 const fileInput=$("#libFile");
 fileInput.onchange=()=>{const f=fileInput.files[0];
  $("#libFileInfo").textContent=f?`Selected: ${f.name} (${fmtSize(f.size)}) — name and size only will be saved.`:""};
 $("#libForm").onsubmit=e=>{e.preventDefault();const fd=new FormData(e.target);
  const f=fileInput.files[0];
  const entry={id:uid(),title:String(fd.get("title")).trim(),subject:String(fd.get("subject")).trim(),
   type:String(fd.get("type")),semester:Number(fd.get("semester"))||1,
   link:String(fd.get("link")||"").trim(),fileName:f?f.name:"",fileSize:f?f.size:0,
   description:String(fd.get("description")||"").trim(),tags:String(fd.get("tags")||"").trim(),
   pinned:false,createdAt:Date.now()};
  if(!entry.title||!entry.subject)return toast("Please enter a title and subject");
  list.push(entry);store.set("notes-library-v1",list);renderLibrary();toast("Added to Notes Library 📚")};
 const search=$("#libSearch");
 search.oninput=e=>{libQuery=e.target.value;const pos=search.selectionStart;renderLibrary();
  const el=$("#libSearch");el.focus();el.setSelectionRange(pos,pos)};
 $("#libType").onchange=e=>{libType=e.target.value;renderLibrary()};
 $("#libSubject").onchange=e=>{libSubject=e.target.value;renderLibrary()};
 $("#libSort").onchange=e=>{libSort=e.target.value;renderLibrary()};
 $$("[data-lib-pin]").forEach(b=>b.onclick=()=>{const e=list.find(x=>x.id===b.dataset.libPin);
  if(e){e.pinned=!e.pinned;store.set("notes-library-v1",list);renderLibrary();
   toast(e.pinned?"Pinned to top 📌":"Unpinned")}});
 $$("[data-lib-del]").forEach(b=>b.onclick=()=>{
  store.set("notes-library-v1",list.filter(x=>x.id!==b.dataset.libDel));
  renderLibrary();toast("Entry deleted")});}

function renderUni(){
 const facs=filterUniversity(uniQuery), schs=filterScholarships(uniQuery);
 $("#uni").innerHTML=`
 <div class="rm-badges">${toolBadge("Faculties → Departments = Tree")}${toolBadge("Search = Linear Searching")}
 ${toolBadge("Scholarships = Array + Sorting by name")}${toolBadge("Links = Hashing (name → page)")}</div>
 <div class="card uni-hero"><img class="hero-logo theme-logo" src="assets/logo-final-light.svg" data-light="assets/logo-final-light.svg" data-dark="assets/logo-final-dark.svg" alt="UniMate — University of Layyah logo">
  <div><h3 style="margin-top:0">${icon("university-info")} University of Layyah</h3>
  <p>22 departments · 62 programs · 5 faculties (as listed on the official website). This page provides public information only — please confirm all details on the official website, <b>ul.edu.pk</b>.</p>
  <div class="controls"><input id="uniSearch" placeholder="Search department / program / scholarship…" value="${esc(uniQuery)}" style="flex:1;min-width:220px">
  ${uniQuery?'<button class="btn" id="uniClear">Clear</button>':""}</div></div></div>

 <h3 class="uni-h">${icon("university-info")} Announcements & Official Links</h3>
 <div class="grid uni-grid">${UNI_LINKS.map(l=>`
  <a class="card uni-link" href="${l.url}" target="_blank" rel="noopener">
   <b>${icon(l.icon)} ${esc(l.title)}</b><p class="muted">${esc(l.desc)}</p>
   <small>Please confirm on the official website ↗</small></a>`).join("")}</div>

 <h3 class="uni-h">${icon("university-info")} Faculties & Departments</h3>
 <div class="grid uni-grid">${facs.map(f=>`
  <div class="card ${f.highlight?"uni-highlight":""}"><h3>${f.highlight?"⭐ ":""}${esc(f.name)}</h3>
  ${f.note?`<p class="muted">${esc(f.note)}</p>`:""}
  <ul class="uni-list">${f.departments.map(d=>`<li>${esc(d)}</li>`).join("")}</ul></div>`).join("")
  ||'<div class="card"><p class="muted">No department or program found — please try another keyword.</p></div>'}</div>

 <h3 class="uni-h">${icon("scholarship")} Scholarships</h3>
 <div class="grid uni-grid">${[...schs].sort((a,b)=>a.name.localeCompare(b.name)).map(s=>`
  <div class="card"><h3>${esc(s.name)}</h3><p class="muted">${esc(s.desc)}</p>
  ${s.tracker?'<button class="btn green" id="uniTracker">Open verification tracker →</button>':""}</div>`).join("")
  ||'<div class="card"><p class="muted">No scholarships found.</p></div>'}</div>
 <p class="muted">Please confirm scholarship conditions and dates on the official Scholarships page — no amounts are listed here, as they may change each year.</p>

 <div class="grid uni-grid">
  <div class="card"><h3>${icon("fee")} How to Check the Fee Structure</h3>
   <ol class="uni-list"><li>Open the official website, <b>ul.edu.pk</b></li>
   <li>Go to the <b>Fee Structure</b> page</li>
   <li>Select your <b>Category</b>, <b>Shift</b> (Morning / Self-Support) and <b>Admission Year</b></li>
   <li>Click Search — your program semester fee will be displayed</li></ol>
   <p class="muted">Fees vary by program and shift, so no amount is listed here — the official page provides the correct figure.</p>
   <a class="btn primary" href="https://ul.edu.pk" target="_blank" rel="noopener" style="display:inline-block;text-decoration:none">Open official website ↗</a></div>
  <div class="card"><h3>${icon("chat")} Contact Directory</h3>
   <ul class="uni-list">
    <li><b>Email:</b> <a href="mailto:info@ul.edu.pk">info@ul.edu.pk</a></li>
    <li><b>Admission Office:</b> +92 0606 920247</li>
    <li><b>Address:</b> University of Layyah, Katchery Road, Layyah</li>
    <li><b>Main Campus:</b> computing and engineering programs are based at the Main Campus — please confirm your campus from your merit list or class notice</li>
    <li><b>Website:</b> <a href="https://ul.edu.pk" target="_blank" rel="noopener">ul.edu.pk</a></li></ul>
   <p class="muted">Please confirm contact numbers and email on the official website, as they may change.</p></div>
 </div>`;
 const inp=$("#uniSearch");
 inp.oninput=e=>{uniQuery=e.target.value;const pos=inp.selectionStart;renderUni();
  const n=$("#uniSearch");n.focus();n.setSelectionRange(pos,pos)};
 const clr=$("#uniClear");if(clr)clr.onclick=()=>{uniQuery="";renderUni()};
 const tr=$("#uniTracker");if(tr)tr.onclick=()=>show("tools");}
/* About */
function renderAbout(){$("#about").innerHTML=`<div class="card presenter-card">
 <img src="assets/presenter.svg" alt="Tanveer Ul Hassan">
 <div><p class="presenter-label">Presented by</p><h3>Tanveer Ul Hassan</h3>
 <p>BS Artificial Intelligence · Section A</p>
 <p class="presenter-uni">University of Layyah</p></div></div>
 <div class="card about-hero" style="margin-top:16px">
 <img class="hero-logo theme-logo" src="assets/logo-final-light.svg" data-light="assets/logo-final-light.svg" data-dark="assets/logo-final-dark.svg" alt="UniMate — University of Layyah logo">
 <div><h3 style="margin-top:0">UniMate — University of Layyah Chat Assistant</h3>
 <p><b>Real-world problem:</b> students stand in long lines at offices for small questions — fees dates, timetable, admission documents, exam date sheets. UniMate answers instantly, 24/7, in English and Roman Urdu, and creates a priority ticket when it cannot answer.</p>
 <p class="muted">Study Roadmap uses a smart local engine (outline parser + question bank) and is AI-API-ready — no live AI API is called yet.</p>
 <p class="muted">Design system: Figma-style tokens, components and auto-layout (see DESIGN.md). Branding: University Orange #F7931E · Green #079B55 · Charcoal #242424.</p></div></div>
 <div class="card" style="margin-top:16px"><h3>${icon("settings")} How each DSA topic is used</h3>
 <table><tr><th>Data Structure</th><th>Used for</th><th>Complexity</th></tr>
 ${[["Array","Quick replies & FAQ list, popularity ranking","Access O(1), search O(n)"],
 ["Linked List","Conversation message chain (prev/next), undo","Append/remove tail O(1)"],
 ["Stack","Context & back navigation, undo question","Push/pop O(1)"],
 ["Queue","Incoming questions, FIFO processing","Enqueue/dequeue O(1)"],
 ["Priority Queue","Urgent student tickets processed first","Insert O(n), dequeue O(1)"],
 ["Binary Tree","Level-order build + Inorder/Preorder/Postorder traversals (DSA Lab)","Traversal O(n)"],
 ["BST","Topic categories, decision navigation","Search O(log n) avg"],
 ["AVL Tree","Self-balancing tree with LL/RR/LR/RL rotations (DSA Lab)","Insert/search O(log n)"],
 ["Graph","Related-topic recommendations (BFS), campus routes (Dijkstra)","BFS O(V+E), Dijkstra O(V²)"],
 ["Hashing","Keyword → intent lookup with chaining","Average O(1)"],
 ["Searching","Linear Search & Binary Search over FAQs/topics","O(n) vs O(log n)"],
 ["Sorting","All 6: Bubble, Selection, Insertion, Merge, Quick, Heap (Sorting Lab); roadmap topics by difficulty","O(n²) to O(n log n)"],
 ["Student Tools","Attendance danger-sort, exam Priority Queue countdown, CGPA planner, fee Queue by due date, scholarship stage checklist, daily quiz","Sort O(n log n), calc O(n)"],
 ["University Info","Faculties→departments Tree, department/scholarship Searching, official links (ul.edu.pk)","Search O(n)"],
 ["Notes Library","Notes/past papers Array in localStorage, Hashing search, Sorting newest/title, pinned favourites first (Priority Queue)","Search O(n), sort O(n log n)"],
 ["Study Roadmap","Outline → 16-week plan: Linked List order, Queue next-topic, Tree units, Graph prerequisites, Hashing+search topic lookup, quiz & short questions per topic","Parse O(n), lookup avg O(1)"]]
 .map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</table></div>
 <div style="margin-top:16px">${backupCard("about")}</div>`;wireBackup("about")}
const savedChat=store.get("chat-history",[]);
if(Array.isArray(savedChat)&&savedChat.length)
 savedChat.slice(-100).forEach(m=>addMessage(m.role==="user"?"user":"bot",String(m.text||""),m.meta||"",false));
else greet();
refreshChips();renderPanel();
const startView=location.hash.replace("#","");if(TITLES[startView]&&startView!=="chat")show(startView);
}
