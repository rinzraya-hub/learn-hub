import Rating from "./Rating";

function CourseCard({title,image,xp,level,rating}){

return(

<div className="course-card">

<img src={image} alt={title}/>

<h3>{title}</h3>

<p>🎮 Level {level}</p>

<p>⚡ {xp} XP</p>

<Rating value={rating}/>

<button>Start Mission</button>

</div>

)

}

export default CourseCard;