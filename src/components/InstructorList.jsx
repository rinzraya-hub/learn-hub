import InstructorCard from "./InstructorCard";

function InstructorList(){

const instructors=[

{
name:"Alex",

speciality:"Artificial Intelligence",

 experience: "8+ Years",

 

  courses: "12 Courses",

  badge: "🏆 AI Expert",

  image: "https://picsum.photos/200?4"
},

{
name:"Sophia",

speciality:"Web Development",

experience: "7+ Years",


image:"https://picsum.photos/200?5"
},



{
  name:"Ava Patel",

  speciality:"Cyber Security",
  experience:"5+ yEARS",
 

  image:"https://picsum.photos/200?6"
},

{
  name:"Ethan Kim",

  speciality:"Python Programming",
  experience:"7+ Years",


  image:"https://picsum.photos/200?7"
},

{
  name:"Mia Rodriguez",

  speciality:"UI/UX Design",
  experience:"6+ Years",


  image:"https://picsum.photos/200?8"
},

{
  name:"Noah Wilson",

  speciality:"Data Science",
  
  experience: "9+ Years",




  image:"https://picsum.photos/200?9"
},

{
  name:"Emma Garcia",

  speciality:"Cloud Computing",

   experience: "8+ Years",
 


  image:"https://picsum.photos/200?10"
},

{
  name:"Lucas Brown",
  speciality:"Mobile App Development",
  experience:" 6+ Years",
  

  image:"https://picsum.photos/200?11"
}



];

return(

<section className="section">

<h2>Top Instructors</h2>

<div className="grid">

{instructors.map((item,index)=>(

<InstructorCard

key={index}

name={item.name}

speciality={item.speciality}

experience={item.experience}

image={item.image}

/>

))}

</div>

</section>

)

}

export default InstructorList;