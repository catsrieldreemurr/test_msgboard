import Image from "next/image"

export default function PostButton(){
    return(
    <button className="bg-gray-900 rounded-full p-5 fixed bottom-5 right-5 hover:bg-gray-950" > 
        <Image src={"/post.png"} height={30} width={30} alt="Post"></Image>
    </button>
    )
}