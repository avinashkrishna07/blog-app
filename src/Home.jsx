import { useEffect, useState } from "react";
import BlogList from "./BlogList";
import useFetch from "./useFetch";

const Home = () => {
//   const [blogs, setBlogs] = useState([
//     { title: 'My new website', body: 'lorem ipsum...', author: 'mario', id: 1 },
//     { title: 'Welcome party!', body: 'lorem ipsum...', author: 'yoshi', id: 2 },
//     { title: 'Web dev top tips', body: 'lorem ipsum...', author: 'mario', id: 3 }
//   ])

  // const [blogs, setBlogs] = useState(null);
  // const [isPending, setIsPending] = useState(true);
  // const [myerror, setmyError] = useState(null);

//   const [name, setName] = useState('mario');

  const handleDelete = (id) => {
    const newBlogs = blogs.filter(blog => blog.id !== id);
    // setBlogs(newBlogs);
  }

    // useEffect(() => {
    //     // console.log('use effect ran');
    //     // console.log(blogs);
    //     setTimeout(() => {
    //         fetch('http://localhost:8000/blogs')
    //         .then(res => {
    //             // console.log(res);
    //             if(!res.ok){
    //                 throw Error('Could not fetch data from that resource.');
    //             }
    //             return res.json();
    //         }).then(data => {
    //             // console.log(data);
    //             setBlogs(data);
    //             setIsPending(false);
    //         }).catch(err => {
    //             setIsPending(false);
    //             setmyError(err.message);
    //             console.log(err.message);
    //         });
    //     }, 1000);

    // }, []);

  const {userData : blogs, isPending, myerror} = useFetch('http://localhost:8000/blogs');

  return (
    <div className="home">
      { isPending && <div>Loading...</div> }
      { myerror && <div>Unable to fetch data from the server...</div>}
      { blogs && <BlogList blogs={blogs} title="All Blogs" handleDelete={handleDelete} />}
      {/* <button onClick={() => setName('luigi')}>change name</button> */}
    </div>
  );
}

export default Home;
