

const admissionData = {
cse: {
label: "CSE",
specializations: [
{ name: "Artificial Intelligence & Machine Learning", fee: "₹1,45,000 / year" },
{ name: "Data Science", fee: "₹1,40,000 / year" },
{ name: "Cyber Security", fee: "₹1,38,000 / year" },
{ name: "IoT", fee: "₹1,35,000 / year" }
]
},
ece: {
label: "ECE",
specializations: [
{ name: "VLSI Design", fee: "₹1,30,000 / year" },
{ name: "Embedded Systems", fee: "₹1,28,000 / year" },
{ name: "Communication Systems", fee: "₹1,25,000 / year" },
{ name: "Signal Processing", fee: "₹1,27,000 / year" }
]
},
civil: {
label: "Civil",
specializations: [
{ name: "Structural Engineering", fee: "₹1,12,000 / year" },
{ name: "Transportation Engineering", fee: "₹1,10,000 / year" },
{ name: "Geotechnical Engineering", fee: "₹1,08,000 / year" },
{ name: "Environmental Engineering", fee: "₹1,09,000 / year" }
]
},
mechanical: {
label: "Mechanical",
specializations: [
{ name: "Thermal Engineering", fee: "₹1,20,000 / year" },
{ name: "CAD / CAM", fee: "₹1,22,000 / year" },
{ name: "Robotics", fee: "₹1,30,000 / year" },
{ name: "Automobile Engineering", fee: "₹1,24,000 / year" }
]
}
};

function openLogin(){
document.getElementById("loginModal").style.display = "flex";
}

function openAdmission(){
document.getElementById("admissionModal").style.display = "flex";
document.getElementById("loginModal").style.display = "none";
resetAdmissionForm();
}

function closeAdmission(){
document.getElementById("admissionModal").style.display = "none";
}

function resetAdmissionForm(){
document.getElementById("admissionName").value = "";
document.getElementById("admissionEmail").value = "";
document.getElementById("admissionBranch").value = "";
document.getElementById("admissionSpecialization").innerHTML = '<option value="">Select Specialization *</option>';
document.getElementById("admissionSpecs").value = "";
document.getElementById("feeText").innerHTML = "Please select branch and specialization to view fee details.";
}

function updateSpecializations(){
let branch = document.getElementById("admissionBranch").value;
let specializationSelect = document.getElementById("admissionSpecialization");
let feeText = document.getElementById("feeText");

specializationSelect.innerHTML = '<option value="">Select Specialization *</option>';
feeText.innerHTML = "Please select specialization to view fee details.";

if(branch && admissionData[branch]){
admissionData[branch].specializations.forEach(function(item){
let option = document.createElement("option");
option.value = item.name;
option.textContent = item.name;
specializationSelect.appendChild(option);
});
}
}

function updateFeeStructure(){
let branch = document.getElementById("admissionBranch").value;
let specialization = document.getElementById("admissionSpecialization").value;
let feeText = document.getElementById("feeText");

if(branch && specialization){
let selectedSpec = admissionData[branch].specializations.find(item => item.name === specialization);

if(selectedSpec){
feeText.innerHTML = `
<b>Branch:</b> ${admissionData[branch].label}<br>
<b>Specialization:</b> ${selectedSpec.name}<br>
<b>Annual Fee:</b> ${selectedSpec.fee}
`;
}
}else{
feeText.innerHTML = "Please select branch and specialization to view fee details.";
}
}

function login(){
let user = document.getElementById("username").value;
let pass = document.getElementById("password").value;

if(user === "rahul" && pass === "1234"){
document.getElementById("loginModal").style.display = "none";
document.getElementById("loading").style.display = "flex";

setTimeout(function(){
document.getElementById("loading").style.display = "none";
document.getElementById("website").style.display = "none";
document.getElementById("dashboard").style.display = "block";
}, 2000);

}else{
alert("Invalid Credentials");
}
}

function showSection(id){
document.querySelectorAll(".sectionBox").forEach(sec => sec.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

function logout(){
location.reload();
}

async function submitAdmission(){
let name = document.getElementById("admissionName").value.trim();
let email = document.getElementById("admissionEmail").value.trim();
let branch = document.getElementById("admissionBranch").value;
let specialization = document.getElementById("admissionSpecialization").value;
let specs = document.getElementById("admissionSpecs").value.trim();

if(!name || !email || !branch || !specialization){
alert("Please fill all required fields (*)!");
return;
}

if(!email.endsWith("@gmail.com")){
alert("Please use Gmail ID only!");
return;
}

let selectedSpec = admissionData[branch].specializations.find(item => item.name === specialization);
let fee = selectedSpec ? selectedSpec.fee : "Not Available";

try{
let response = await fetch("/api/admissions", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({
name: name,
email: email,
branch: admissionData[branch].label,
specialization: specialization,
fee: fee,
preferences: specs
})
});

let result = await response.json();

if(response.ok){
alert(`Admission Application Submitted Successfully!

Name: ${name}
Email: ${email}
Branch: ${admissionData[branch].label}
Specialization: ${specialization}
Fee: ${fee}

Saved to database successfully!`);

closeAdmission();
resetAdmissionForm();
}else{
alert(result.message || "Failed to submit admission");
}
}catch(error){
alert("Server connection failed. Please try again.");
console.log(error);
}
}

// PHOTO MODAL FUNCTIONS
function openPhotoModal(id, title, imgUrl, desc){
document.getElementById('photoModal').style.display = 'flex';
document.getElementById('modalImg').src = imgUrl;
document.getElementById('modalTitle').textContent = title;
document.getElementById('modalDesc').textContent = desc;
}

function closePhotoModal(){
document.getElementById('photoModal').style.display = 'none';
}

function openRecruitersModal(){
document.getElementById('recruitersModal').style.display = 'flex';
}

function closeRecruitersModal(){
document.getElementById('recruitersModal').style.display = 'none';
}

// Close modals on outside click
window.onclick = function(event){
if(event.target.classList.contains('photoModal')){
event.target.style.display = 'none';
}
if(event.target.id === "loginModal"){
document.getElementById("loginModal").style.display = "none";
}
if(event.target.id === "admissionModal"){
document.getElementById("admissionModal").style.display = "none";
}
}
