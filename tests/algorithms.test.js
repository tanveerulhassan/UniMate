const assert=require("assert");
const {KB_SEED,HashTable,LinkedList,Stack,Queue,PriorityQueue,BST,Graph,bubbleSort,linearSearch,binarySearch,matchIntent,campusGraph}=require("../app.js");
let n=0;const t=(name,fn)=>{fn();n++;console.log("✓",name)};
function buildHash(){const h=new HashTable(16);KB_SEED.forEach(k=>k.keywords.forEach(kw=>kw.split(/\s+/).forEach(w=>h.put(w,k.id))));return h}
t("KB has ~40 intents",()=>assert(KB_SEED.length>=38));
t("intent: fees Roman Urdu",()=>{const r=matchIntent(KB_SEED,buildHash(),"fees kab jama karni hai");assert.equal(r.intent.id,"fees")});
t("intent: admission",()=>{const r=matchIntent(KB_SEED,buildHash(),"admission kaise milega merit list");assert.equal(r.intent.id,"admission")});
t("intent: hostel",()=>{const r=matchIntent(KB_SEED,buildHash(),"hostel room chahiye");assert.equal(r.intent.id,"hostel")});
t("intent: unknown -> null/low",()=>{const r=matchIntent(KB_SEED,buildHash(),"quantum physics relativity");assert(!r.intent||r.score<2)});
t("hash put/get + chaining",()=>{const h=new HashTable(4);for(let i=0;i<20;i++)h.put("k"+i,i);
 assert.deepEqual(h.get("k7"),[7]);assert(h.collisions()>0);assert(h.loadFactor()>1)});
t("linked list append/traverse/removeLast",()=>{const l=new LinkedList();l.append("a");l.append("b");l.append("c");
 assert.deepEqual(l.traverse(),["a","b","c"]);assert.equal(l.tail.prev.value,"b");assert.equal(l.removeLast(),"c");assert.equal(l.length,2)});
t("stack LIFO",()=>{const s=new Stack();s.push(1);s.push(2);assert.equal(s.pop(),2);assert.equal(s.peek(),1)});
t("queue FIFO",()=>{const q=new Queue();q.enqueue("a");q.enqueue("b");assert.equal(q.dequeue(),"a")});
t("priority queue urgent first",()=>{const p=new PriorityQueue();p.enqueue("normal",2);p.enqueue("urgent",1);
 assert.equal(p.dequeue(),"urgent");assert.equal(p.dequeue(),"normal")});
t("BST insert/search/traversals",()=>{const b=new BST();["Library","Academics","Fees"].forEach(k=>b.insert(k,k));
 assert.deepEqual(b.inorder(),["Academics","Fees","Library"]);assert.equal(b.search("Fees").found,"Fees");
 assert.equal(b.search("Nope").found,null);assert.equal(b.preorder()[0],"Library")});
t("graph BFS/DFS",()=>{const g=campusGraph();const bfs=g.bfs("Main Gate");
 assert.equal(bfs[0],"Main Gate");assert(bfs.includes("Library"));assert.equal(g.dfs("Main Gate")[0],"Main Gate")});
t("Dijkstra gate->library",()=>{const r=campusGraph().dijkstra("Main Gate","Library");
 assert.deepEqual(r.path,["Main Gate","Admin Block","Academic Block","Library"]);assert.equal(r.cost,6)});
t("bubble sort descending + counts",()=>{const r=bubbleSort([3,9,1,7]);assert.deepEqual(r.sorted,[9,7,3,1]);assert(r.swaps>0)});
t("linear/binary search",()=>{assert.equal(linearSearch(["a","b","c"],"b"),1);
 const bs=binarySearch(["a","b","c","d","e"],"d");assert.equal(bs.index,3);assert(bs.steps<=3)});
console.log(`\n${n}/${n} tests passed`);

/* ---- Added: all sorting, AVL, binary tree ---- */
const {selectionSort,insertionSort,mergeSort,quickSort,heapSort,bubbleSortAsc,SORTS,
 buildBinaryTree,treeTraversals,treeHeight,treeCount,AVLTree,avlFromArray}=require("../app.js");
const SAMPLE=[38,27,43,3,9,82,10], EXPECT=[3,9,10,27,38,43,82];
for(const [name,fn] of [["bubble",bubbleSortAsc],["selection",selectionSort],["insertion",insertionSort],
 ["merge",mergeSort],["quick",quickSort],["heap",heapSort]]){
 t(`sort: ${name} sorts + counts + steps`,()=>{const r=fn(SAMPLE);
  assert.deepEqual(r.sorted,EXPECT);assert(r.comparisons>0);assert(r.steps.length>=2);
  assert.deepEqual(r.steps[r.steps.length-1],EXPECT);
  assert.deepEqual(fn([5]).sorted,[5]);assert.deepEqual(fn([]).sorted,[]);
  assert.deepEqual(fn([4,4,1,4]).sorted,[1,4,4,4])});
}
t("SORTS registry has all 6 with complexity",()=>{assert.deepEqual(Object.keys(SORTS).sort(),
 ["bubble","heap","insertion","merge","quick","selection"]);
 Object.values(SORTS).forEach(s=>assert(/O\(/.test(s.complexity)))});
t("AVL LL rotation 30,20,10",()=>{const a=avlFromArray([30,20,10]);
 assert.equal(a.root.value,20);assert(a.rotationLog.some(x=>x.startsWith("LL")));assert(a.isBalanced())});
t("AVL RR rotation 10,20,30",()=>{const a=avlFromArray([10,20,30]);
 assert.equal(a.root.value,20);assert(a.rotationLog.some(x=>x.startsWith("RR")));assert(a.isBalanced())});
t("AVL LR rotation 30,10,20",()=>{const a=avlFromArray([30,10,20]);
 assert.equal(a.root.value,20);assert(a.rotationLog.some(x=>x.startsWith("LR")));assert(a.isBalanced())});
t("AVL RL rotation 10,30,20",()=>{const a=avlFromArray([10,30,20]);
 assert.equal(a.root.value,20);assert(a.rotationLog.some(x=>x.startsWith("RL")));assert(a.isBalanced())});
t("AVL inorder sorted + balanced + BF in range (1..15)",()=>{const a=avlFromArray([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]);
 assert.deepEqual(a.inorder(),[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]);assert(a.isBalanced());
 assert(a.root.height<=5);(function chk(n){if(!n)return;assert(Math.abs(a.balance(n))<=1);chk(n.left);chk(n.right)})(a.root)});
t("AVL insert returns rotation name / none",()=>{const a=new AVLTree();
 assert.equal(a.insert(10),"none");assert.equal(a.insert(20),"none");assert.equal(a.insert(30),"RR")});
t("binary tree level-order traversals",()=>{const r=buildBinaryTree([1,2,3,4,5,6,7]);const t=treeTraversals(r);
 assert.deepEqual(t.inorder,[4,2,5,1,6,3,7]);assert.deepEqual(t.preorder,[1,2,4,5,3,6,7]);
 assert.deepEqual(t.postorder,[4,5,2,6,7,3,1]);assert.equal(treeHeight(r),3);assert.equal(treeCount(r),7)});
t("binary tree with nulls + empty",()=>{const r=buildBinaryTree([1,null,3,null,4]);const t=treeTraversals(r);
 assert.deepEqual(t.inorder,[1,3,4]);assert.equal(treeCount(r),3);
 assert.equal(buildBinaryTree([]),null);assert.equal(treeHeight(null),0)});
console.log(`\nTOTAL ${n}/${n} tests passed`);

/* ---- Added: Study Roadmap ---- */
const {SAMPLE_OUTLINE,parseOutline,buildRoadmap,generateRoadmap,generateQuiz,
 nextTopic,roadmapProgress,searchTopics,sortTopicsByDifficulty}=require("../app.js");
t("roadmap: parseOutline units + topics in order",()=>{
 const u=parseOutline(SAMPLE_OUTLINE);assert.equal(u.length,4);
 assert.equal(u[0].topics[0],"Arrays and Complexity Analysis");
 assert(u[1].topics.some(x=>/AVL/.test(x)))});
t("roadmap: parseOutline bullets/numbers/semicolons, no unit header",()=>{
 const u=parseOutline("- Alpha topic\n2. Beta topic; Gamma topic");
 assert.equal(u.length,1);assert.deepEqual(u[0].topics,["Alpha topic","Beta topic","Gamma topic"]);
 assert.deepEqual(parseOutline(""),[])});
t("roadmap: buildRoadmap 16-week plan, prerequisites, difficulty",()=>{
 const r=generateRoadmap(SAMPLE_OUTLINE,{semester:3,subject:"Data Structures"});
 assert.equal(r.topics.length,13);assert.equal(r.weekPlan.length,16);
 assert.equal(r.topics[0].prerequisite,"None — start here");
 assert.equal(r.topics[1].prerequisite,r.topics[0].title);
 assert(r.topics.every(t=>t.week>=1&&t.week<=16&&t.days>=2));
 const avl=r.topics.find(t=>/AVL/.test(t.title));assert.equal(avl.difficulty,"Hard");
 assert.equal(r.semester,3);assert(r.totalDays>0)});
t("roadmap: nextTopic queue front + progress %",()=>{
 const r=buildRoadmap(SAMPLE_OUTLINE,{});
 assert.equal(nextTopic(r.topics,[]).id,"t1");
 assert.equal(nextTopic(r.topics,["t1","t2"]).id,"t3");
 assert.equal(nextTopic(r.topics,r.topics.map(t=>t.id)),null);
 assert.equal(roadmapProgress(r.topics,[]),0);
 assert.equal(roadmapProgress(r.topics,r.topics.map(t=>t.id)),100)});
t("roadmap: searchTopics hash bucket + matches",()=>{
 const r=buildRoadmap(SAMPLE_OUTLINE,{});
 const s=searchTopics(r.topics,"avl");assert.equal(s.matches.length,1);
 assert(s.hashBucket>=0&&s.hashBucket<16);assert(s.comparisons===r.topics.length);
 assert.equal(searchTopics(r.topics,"").matches.length,r.topics.length)});
t("roadmap: sortTopicsByDifficulty hardest first, order preserved copy",()=>{
 const r=buildRoadmap(SAMPLE_OUTLINE,{});const s=sortTopicsByDifficulty(r.topics);
 assert.equal(s[0].difficultyLevel,3);
 assert(s.every((t,i)=>i===0||s[i-1].difficultyLevel>=t.difficultyLevel));
 assert.equal(r.topics[0].id,"t1")});
t("quiz: bank topics give real MCQs with valid answers",()=>{
 for(const topic of ["Stack and its Applications","AVL Tree and Rotations",
  "Merge Sort, Quick Sort and Heap Sort","Hashing and Hash Table","Graph, BFS and DFS"]){
  const q=generateQuiz(topic);assert.equal(q.source,"question-bank",topic);
  assert.equal(q.mcqs.length,3);assert(q.shortQuestions.length>=2);assert(q.studyPoints.length>=3);
  q.mcqs.forEach(m=>{assert.equal(m.options.length,4);
   assert(m.answer>=0&&m.answer<4);assert(m.why.length>5)})}});
t("quiz: AVL LL question answer is correct option",()=>{
 const q=generateQuiz("AVL Tree and Rotations");
 const m=q.mcqs.find(x=>/30, 20, 10/.test(x.q));
 assert(/LL/.test(m.options[m.answer]))});
t("quiz: unknown topic gets generated template, still complete",()=>{
 const q=generateQuiz("Photosynthesis in Plants");
 assert.equal(q.source,"generated-template");assert.equal(q.mcqs.length,3);
 assert(q.studyPoints.some(p=>/Photosynthesis/.test(p)));
 assert(q.shortQuestions.some(p=>/Photosynthesis/.test(p)))});
console.log(`\nTOTAL WITH ROADMAP ${n}/${n} tests passed`);

/* ---- Added: Student Tools ---- */
const {attendanceStats,sortAttendanceByDanger,daysUntil,countdownParts,sortExams,
 GRADE_SCALE,cgpaCalc,requiredGPA,sortByDueDate,feeSummary,
 SCHOLARSHIP_STAGES,SCHOLARSHIP_DOCS,scholarshipProgress,dailyQuizQuestions}=require("../app.js");
t("tools: attendance eligible + canMiss",()=>{
 const s=attendanceStats(40,36);assert.equal(s.pct,90);assert(s.eligible);
 assert.equal(s.canMiss,8); // 36/48 = 75%
 assert.equal(attendanceStats(46,35).pct,76.1);
 assert.equal(attendanceStats(46,35).canMiss,0)});
t("tools: attendance below 75% + needPresent",()=>{
 const s=attendanceStats(30,21);assert.equal(s.pct,70);assert(!s.eligible);
 assert.equal(s.needPresent,6); // 27/36 = 75%
 assert.equal(attendanceStats(0,0).pct,0);
 assert.equal(attendanceStats(10,99).present,10)});
t("tools: sortAttendanceByDanger lowest first, copy",()=>{
 const list=[{subject:"A",total:10,present:9},{subject:"B",total:10,present:6},
  {subject:"C",total:10,present:8}];
 assert.deepEqual(sortAttendanceByDanger(list).map(x=>x.subject),["B","C","A"]);
 assert.equal(list[0].subject,"A")});
t("tools: exam sorting + countdown + daysUntil",()=>{
 const exams=[{subject:"Late",date:"2026-01-10",time:"09:00"},
  {subject:"Soon",date:"2026-01-03",time:"09:00"}];
 assert.deepEqual(sortExams(exams).map(e=>e.subject),["Soon","Late"]);
 const c=countdownParts(new Date("2026-01-03T09:00:00"),new Date("2026-01-01T09:00:00"));
 assert.deepEqual([c.past,c.days,c.hours],[false,2,0]);
 assert(countdownParts(new Date("2026-01-01"),new Date("2026-01-03")).past);
 assert.equal(daysUntil("2026-01-04",new Date("2026-01-01T09:00:00"),"09:00"),3)});
t("tools: CGPA weighted calc + grade scale",()=>{
 const r=cgpaCalc([{credits:17,gpa:3.2},{credits:18,gpa:3.4}]);
 assert.equal(r.credits,35);assert.equal(r.cgpa,3.3);
 assert.equal(cgpaCalc([]).cgpa,0);
 assert.equal(GRADE_SCALE[0][1],4.0)});
t("tools: required GPA feasible + infeasible + secured",()=>{
 const ok=requiredGPA(3.0,60,3.2,18);assert.equal(ok.required,3.87);assert(ok.feasible);
 const no=requiredGPA(2.5,90,3.5,18);assert(!no.feasible);assert(no.required>4);
 assert(/not achievable/.test(no.message));
 assert(requiredGPA(3.8,60,3.5,18).feasible);
 assert.equal(requiredGPA(3,60,3.5,0).required,null)});
t("tools: fee summary paid/pending/overdue + due sort",()=>{
 const now=new Date("2026-01-15T12:00:00");
 const list=[{title:"B",amount:5000,dueDate:"2026-01-20",paid:false},
  {title:"A",amount:25000,dueDate:"2026-01-10",paid:false},
  {title:"C",amount:24000,dueDate:"2025-12-10",paid:true}];
 const s=feeSummary(list,now);
 assert.deepEqual([s.paid,s.pending,s.overdue,s.overdueAmount],[24000,30000,1,25000]);
 assert.deepEqual(sortByDueDate(list).map(x=>x.title),["C","A","B"])});
t("tools: scholarship progress stages + docs + next step",()=>{
 assert.equal(SCHOLARSHIP_STAGES.length,5);assert.equal(SCHOLARSHIP_DOCS.length,6);
 const p=scholarshipProgress({stage:1,docs:{"CNIC copy":true,"Domicile":true}});
 assert.equal(p.stage,"Provisionally Selected");assert.equal(p.docsDone,2);
 assert(p.pct>0&&p.pct<100);assert(/Transcript/.test(p.nextStep));
 const done=scholarshipProgress({stage:4,docs:Object.fromEntries(SCHOLARSHIP_DOCS.map(d=>[d,true]))});
 assert.equal(done.pct,100);assert(/Complete/.test(done.nextStep))});
t("tools: daily quiz 5 unique valid MCQs",()=>{
 let seed=42;const rng=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
 const q=dailyQuizQuestions(5,rng);assert.equal(q.length,5);
 assert.equal(new Set(q.map(x=>x.q)).size,5);
 q.forEach(m=>{assert.equal(m.options.length,4);assert(m.answer>=0&&m.answer<4);assert(m.topic)})});


/* ---- Added: University Info ---- */
const {UNI_LINKS,UNI_FACULTIES,UNI_SCHOLARSHIPS,filterUniversity,filterScholarships}=require("../app.js");
t("uni: official links only ul.edu.pk",()=>{
 assert(UNI_LINKS.length>=5);
 UNI_LINKS.forEach(l=>assert(l.url.startsWith("https://ul.edu.pk"),l.url))});
t("uni: faculties tree, computing highlighted with AI/CS",()=>{
 assert.equal(UNI_FACULTIES.length,5);
 const f=UNI_FACULTIES.find(x=>x.highlight);
 assert(f&&/Computing/.test(f.name));
 assert(f.departments.some(d=>/Artificial Intelligence/.test(d)));
 assert(f.departments.some(d=>/Computer Science/.test(d)))});
t("uni: filterUniversity searching",()=>{
 assert.equal(filterUniversity("").length,5);
 const r=filterUniversity("artificial");
 assert.equal(r.length,1);assert(/Computing/.test(r[0].name));
 assert.equal(filterUniversity("zzzz").length,0)});
t("uni: scholarships list + filter, no amounts",()=>{
 assert(UNI_SCHOLARSHIPS.length>=8);
 assert(UNI_SCHOLARSHIPS.some(s=>/Honhaar/.test(s.name)&&s.tracker));
 assert(UNI_SCHOLARSHIPS.some(s=>/PEEF/.test(s.name)));
 assert.equal(filterScholarships("ehsaas").length,1);
 UNI_SCHOLARSHIPS.forEach(s=>assert(!/PKR|Rs\.?\s*\d/.test(s.desc),s.name))});
console.log(`\nTOTAL WITH UNIVERSITY INFO ${n}/${n} tests passed`);

/* ---- Added: Notes Library ---- */
const {NOTE_TYPES,searchNotes,filterNotes,sortNotes,noteSubjects,notesStats}=require("../app.js");
const LIB=[
 {id:"1",title:"Example: Chapter 1 Notes",subject:"Subject 1 (example)",type:"Notes",semester:1,description:"revision",tags:"chapter 1",pinned:true,createdAt:1000},
 {id:"2",title:"Example: Midterm Past Paper",subject:"Subject 2 (example)",type:"Past Paper",semester:2,description:"practice",tags:"midterm",pinned:false,createdAt:3000},
 {id:"3",title:"Example: Assignment Brief",subject:"Subject 1 (example)",type:"Assignment",semester:1,description:"deadline",tags:"assignment",pinned:false,createdAt:2000}];
t("library: types + search hashing bucket/comparisons",()=>{
 assert.deepEqual(NOTE_TYPES,["Notes","Past Paper","Assignment","Slides"]);
 const r=searchNotes(LIB,"midterm");assert.equal(r.matches.length,1);
 assert.equal(r.matches[0].id,"2");assert(r.hashBucket>=0&&r.hashBucket<16);
 assert.equal(r.comparisons,3);assert(/Hashing/.test(r.method));
 assert.equal(searchNotes(LIB,"").matches.length,3);
 assert.equal(searchNotes(LIB,"zzzz").matches.length,0)});
t("library: filter by type + subject + query",()=>{
 assert.equal(filterNotes(LIB,{type:"Notes"}).length,1);
 assert.equal(filterNotes(LIB,{subject:"Subject 1 (example)"}).length,2);
 assert.equal(filterNotes(LIB,{query:"example",type:"Past Paper"}).length,1);
 assert.equal(filterNotes(LIB,{type:"All",subject:"All"}).length,3)});
t("library: sort pinned first, then newest / title",()=>{
 assert.deepEqual(sortNotes(LIB,"newest").map(e=>e.id),["1","2","3"]);
 assert.deepEqual(sortNotes(LIB,"title").map(e=>e.id),["1","3","2"]);
 assert.deepEqual(sortNotes([{id:"a",title:"B",createdAt:5},{id:"b",title:"A",createdAt:9}],"newest").map(e=>e.id),["b","a"])});
t("library: subjects + stats counts",()=>{
 assert.deepEqual(noteSubjects(LIB),["Subject 1 (example)","Subject 2 (example)"]);
 const s=notesStats(LIB);
 assert.deepEqual([s.total,s.pinned,s.subjects],[3,1,2]);
 assert.equal(s.byType["Past Paper"],1);assert.equal(s.byType["Slides"],0);
 assert.equal(notesStats([]).total,0)});
const {resolveTheme}=require("../app.js");
t("theme: saved choice wins over system",()=>{
 assert.equal(resolveTheme("dark",false),"dark");assert.equal(resolveTheme("light",true),"light")});
t("theme: first visit follows prefers-color-scheme",()=>{
 assert.equal(resolveTheme(null,true),"dark");assert.equal(resolveTheme(null,false),"light");
 assert.equal(resolveTheme("bogus",true),"dark")});
console.log(`\nTOTAL WITH NOTES LIBRARY + THEME ${n}/${n} tests passed`);
