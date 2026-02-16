import { GetServerSideProps } from "next";


interface Post{
    id:number;
    title:string;
    body:string;
}

interface Props{
    posts:Post[];
}

export default function Posts({posts}:Props){
    return (
        <div>
            <h1 className="ml-10 font-bold text-3xl">Posts</h1>
            {posts.map((post)=>(
                <div className="flex-col m-10 p-10" key = {post.id} style={{border:"2px solid black"}}>
                    <h3 className="font-bold text-lg">{post.title}</h3>
                    <hr className="mb-5" />
                    <p className="display-block">{post.body}</p>
                </div>
            ))}
        </div>
    )
}


export const getServerSideProps:GetServerSideProps = async()=>{
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data:Post[] = await res.json();

    return {
        props:{
            posts:data.slice(0,10)
        }
    }
}