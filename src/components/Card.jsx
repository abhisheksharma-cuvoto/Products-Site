import Image from "next/image";

function Card({ data }) {
  return (
    <div className="w-[300px] p-4 border border-zinc-800 cursor-pointer hover:bg-zinc-900">
      <h1 className="text-lg">{data.title}</h1>
      <p className="text-zinc-400 text-xl py-2">${data.price}</p>
      <div className="bg-white w-full h-[300px] p-4 overflow-hidden">
        <Image src={data.image} alt={data.title} width={"300"} height={"200"} />
      </div>
    </div>
  );
}

export default Card;
