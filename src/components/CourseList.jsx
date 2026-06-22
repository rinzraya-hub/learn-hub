import CourseCard from "./CourseCard";

function CourseList(){

const courses=[

{
title:"AI Adventure",

image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHPTL6EJ_sa1n3bYH-lTBG4MgQapYU8HAjY3NmrSel6w&s=10",

xp:1200,

level:3,

rating:5
},

{
title:"Web Warrior",

image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsughzPYvghQofFgGRTySOuFsaSjRKt2zg440FzpkKXQ&s=10",

xp:950,

level:2,

rating:4
},

{
title:"Python Master",

image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVlX0Xaa5At7KrWnjW0bSiotIrJSRXv5UMpBKnYU8SVQ&s=10",

xp:1500,

level:4,

rating:5
},

{
  title:"Cyber Security Defender",
  image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBL6y_Yakon8O4lYQdgU7nXw0a1a0C9IY3NagP2hauGw&s=10",
  xp:1800,
  level:4,
  rating:5
},

{
  title:"UI/UX Design Master",
  image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4E-Z5z3jrVDNmD4dIDiEwVuqcCXI80Te6JzEgoiuzKg&s=10",
  xp:1400,
  level:3,
  rating:4
},
{
  title: "Data Science Explorer",

  image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",

  xp: 2100,

  level: 5,

  rating: 5
},

{
  title: "Cloud Computing Architect",

  image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa",

  xp: 2000,

  level: 5,

  rating: 5
},

{
  title: "Mobile App Creator",

  image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c",

  xp: 1700,

  level: 4,

  rating: 4
}



];

return(

<section className="section">

<h2>Popular Courses</h2>

<div className="grid">

{courses.map((course,index)=>(

<CourseCard

key={index}

title={course.title}

image={course.image}

xp={course.xp}

level={course.level}

rating={course.rating}

/>

))}

</div>

</section>

)

}

export default CourseList;