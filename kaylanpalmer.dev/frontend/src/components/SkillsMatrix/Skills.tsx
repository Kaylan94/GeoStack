import { useEffect, useState } from "react";
import { fetchSkills } from "../../services/api";
import SkeletonCard from "./SkeletonCard";
import { AnimatePresence, motion } from "framer-motion";

interface Skill {
  id: number
  name: string
  category: string
  level: number
  years_experience: number
}

export default function Skills() {

  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSkills().then(data => {
      setSkills(data)
      // console.log("Fetched skills:", data)
      setLoading(false)
    })
  }, [])

  // if (loading) return <div>Loading...</div>
  if (loading) return (
    <div className="skills-grid">
      {[...Array(6)].map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
  else if (skills.length === 0) return <div>No skills found.</div>

  return (
    
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <header className="mb-12 max-w-3xl">
        <h2 className="text-3xl font-semibold">Skills</h2>
        <p className="mt-3 text-neutral-400">
          I have a diverse skill set that spans across the full stack, with a strong focus on geospatial technologies and data engineering. I am proficient in a wide range of 
          programming languages, frameworks, and tools that enable me to design, build, and operate complex systems end-to-end.
        </p>
      </header>
      <AnimatePresence>
        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              className="skill-card"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ duration: 0.4 }}
            >
              <div className="skill-header">
                <span>{skill.name}</span>
                <span> - </span>
                <span style={{color: "grey"}}>{skill.years_experience} years</span>
              </div>
              <motion.div
                key={idx}
                className="skill-progress"
                initial={{ width: 0, height: 0 }}
                animate={{ width: `${skill.level}0%`, height: "2px" }}
                transition={{ duration: 0.4 }}
                style={{ backgroundColor: `hsl(${skill.level * 180}, 70%, 50%)`, borderRadius: "9999px", opacity: 0.8 }}
              > 
      
              </motion.div>
            </motion.div>
          ))}
        </div>
      </AnimatePresence>
      
    </section>
  )
  
}

export type { Skill }