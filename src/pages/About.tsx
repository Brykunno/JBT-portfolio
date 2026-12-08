
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"


import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { motion } from "framer-motion";

function About() {

  
  interface Logos{
    name:string,
    logo:string
  }

  const logos:Logos[] = [
    { name:"python", logo:"/icons/python-original.svg" },
    { name:"mysql", logo:"/icons/mysql-original.svg" },
    { name:"php", logo:"/icons/php-original.svg" },
    { name:"javascript", logo:"/icons/javascript-original.svg" },
    { name:"django-rest-framework", logo:"/icons/djangorest-plain-wordmark.svg" },
    { name:"laravel", logo:"/icons/laravel-original.svg" },
    { name:"react", logo:"/icons/react-original.svg" },
    { name:"axios", logo:"/icons/axios-plain-wordmark.svg" },
    { name:"git", logo:"/icons/git-original.svg" },
    { name:"html5", logo:"/icons/html.svg" },
    { name:"css3", logo:"/icons/css3-original.svg" },
    { name:"bootstrap", logo:"/icons/bootstrap-original.svg" },
    { name:"tailwindcss", logo:"/icons/tailwindcss-original.svg" },
  ]

  const skillGroups: { title: string; items: string[] }[] = [
    {
      title: "Data & Databases",
      items: ["MySQL", "Database Modeling", "Data Cleaning & Validation", "Excel Macros", "Basic Statistics with Python"],
    },
    {
      title: "Languages",
      items: ["Python", "PHP", "JavaScript"],
    },
    {
      title: "Backend & APIs",
      items: ["RESTful API Development", "Django REST Framework", "Laravel", "JWT Authentication"],
    },
    {
      title: "Frontend & Tools",
      items: ["React.js", "jQuery", "Axios", "HTML", "CSS", "Bootstrap", "Tailwind", "Git"],
    },
  ]

  return (
    
    <div className='text-center max-w-7xl min-w-2xs '>
      <motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1, ease: "easeOut" }}
  viewport={{ once: true, amount: 0.3 }}
>
      <div className=' max-w-dvh  px-5 mx-auto mb-3'>
  <h1 className='text-4xl font-bold my-5'>
          ABOUT ME
      </h1>

      <div className=" gap-8 mt-5 w-full ">
        <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-none shadow-lg">
          <CardHeader>
            <CardTitle className='text-lg'>Hey, I'm John Bryan</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm md:text-lg text-muted-foreground text-left md:text-center">
              I'm a Data Analyst growing into Data Engineering. For over a year I've been creating reports for a banking client: cleaning the data, querying it with SQL, and automating report creation with Python and Streamlit, Power Query and VBA macros. That work started with an internship where I analyzed debtor and collection data and built Excel macro reports to track agent productivity and collection performance.
            </p>
            <p className="text-sm md:text-lg text-muted-foreground mt-4 text-left md:text-center">
              Before that, I spent my BS Information Technology degree (Magna Cum Laude) building the systems that produce and serve data: designing MySQL database models, writing RESTful APIs in Django REST Framework and Laravel, and enforcing data validation at the point of entry. I want to bring both sides together by building reliable, well-modeled data pipelines.
            </p>
          </CardContent>
        </Card>
      </div>
      </div>
    
     


    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-5 mb-6 text-left">
      {skillGroups.map((group) => (
        <Card key={group.title} className="border-none shadow-lg bg-card/80">
          <CardHeader>
            <CardTitle className="text-base md:text-lg">{group.title}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {group.items.map((skill) => (
              <span key={skill} className="text-xs md:text-sm bg-chart-5/30 ring-1 ring-chart-3 rounded-xl px-2 py-1">
                {skill}
              </span>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>

    <style>{`
      @keyframes marquee {
        0% { transform: translateX(0%); }
        100% { transform: translateX(-50%); }
      }
    `}</style>
    <div
      className="hidden md:block relative overflow-hidden max-w-7xl p-4 group [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [mask-repeat:no-repeat] [mask-size:100%_100%] [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <div
        className="flex gap-5 w-full flex-nowrap"
        style={{
          animation: "marquee 20s linear infinite",
          animationPlayState: "running"
        }}
        onMouseEnter={e => (e.currentTarget.style.animationPlayState = "paused")}
        onMouseLeave={e => (e.currentTarget.style.animationPlayState = "running")}
      >
        {[...logos, ...logos].map((item, index) => (
          <Tooltip key={`${item.name}-${index}`}>
           <TooltipTrigger><Card className="flex-shrink-0 w-28 p-4 cursor-pointer hover:translate-y-[-3px] hover:shadow-2xl shadow-accent-foreground hover:ring-1  transition ease-in duration-200" key={`${item.name}-${index}}`}>
            <CardContent className="p-0 flex justify-center items-center">
              <img src={item.logo} alt={item.name} className=" h-8 w-8 md:h-12 md:w-12" />
            </CardContent>
          </Card>
          <TooltipContent>
    <p>{item.name}</p>
  </TooltipContent>
          </TooltipTrigger>
          </Tooltip>
        ))}
      </div>
    </div>


<div className="md:hidden max-w-full mb-10">
  <div className="flex flex-wrap gap-4 justify-center">
    {[...logos].map((item, index) => (
      <Tooltip key={`${item.name}-${index}`}>
        <TooltipTrigger>
          <Card className="flex-1 flex-shrink-0 w-24 sm:w-28 p-4 cursor-pointer hover:translate-y-[-3px] hover:shadow-2xl shadow-accent-foreground hover:ring-1 transition ease-in duration-200">
            <CardContent className="p-0 flex justify-center items-center">
              <img
                src={item.logo}
                alt={item.name}
                className="h-8 w-8 sm:h-12 sm:w-12"
              />
            </CardContent>
          </Card>
        </TooltipTrigger>
        <TooltipContent>
          <p>{item.name}</p>
        </TooltipContent>
      </Tooltip>
    ))}
  </div>
</div>



    


</motion.div>


    </div>
  )
}

export default About
