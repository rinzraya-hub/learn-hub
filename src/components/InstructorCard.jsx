function InstructorCard({
   name,
  speciality,
  experience,
  image
})
{

return(

<div className="instructor-card">

<img src={image} alt={name}/>

<h3>{name}</h3>

     
      <p>💡 {speciality}</p>

      <p>🕒 {experience}</p>

  

</div>

)

}

export default InstructorCard;