import Hello from "@/components/Hello";


const Home =  () => {
  
  console.log("Hello deepak, I am server side component");
  return (
    <main>
      <div className="m-4 font-bold text-5xl underline">Welcome to next.js</div>
      <Hello/>
    </main>
  );
};

export default Home;
