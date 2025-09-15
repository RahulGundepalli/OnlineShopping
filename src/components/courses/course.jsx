// import axios from "axios";
// import { useEffect, useState } from "react";

// export function Courses() {
//   const [course, setCourse] = useState([]);

//   useEffect(() => {
//     axios.get("courses.json")
//       .then((response) => {
//         setCourse(response.data);
//       })
      
//   }, []);

//   return (
//     <div className="container-fluid">
//       <main className="d-flex flex-wrap">
//         {course.map((courseItem, index) => (
//           <div className="card m-2" key={index}>
//             <img
//               src={courseItem.image}
//               alt={courseItem.title}
//               className="card-img-top"
//             />
//             <div className="card-header">{courseItem.title}</div>
//             <div className="card-body">
//               <dl>
//                 <dt>Faculty</dt>
//                 <dd>{courseItem.faculty}</dd>
//                 <dt>Duration</dt>
//                 <dd>{courseItem.duration}</dd>
//               </dl>
//             </div>
//             <div className="card-footer">
//               <button className="btn btn-primary w-100">Join Course</button>
//             </div>
//           </div>
//         ))}
//       </main>
//     </div>
//   );
// }



import axios from "axios";
import { useEffect, useState } from "react";

export function Courses(){

 const [course, setCourse] = useState([]);


 useEffect(()=>{
    axios.get("courses.json")
    .then(response=>{
        setCourse(response.data);
    });
 },[]);

    return(
        <div className="container-fluid">
  <main className="d-flex flex-wrap mt-4">
                {
                    course.map((courseItem,index)=>
                        <div key={index} className="card m-2 p-2">
                            <img src={courseItem.image} className="card-img-top" height="120" />
                            <div className="card-header">
                                <div className="fw-bold">{courseItem.title}</div>
                            </div>
                            <div className="card-body">
                                <dl>
                                    <dt>Faculty</dt>
                                    <dd>{courseItem.faculty}</dd>
                                    <dt>Duration</dt>
                                    <dd>{courseItem.duration}</dd>
                                </dl>
                            </div>
                            <div className="card-footer">
                                <button className="btn btn-primary w-100">Join Course</button>
                            </div>
                        </div>
                    )
                }
            </main>
        </div>
    )
}