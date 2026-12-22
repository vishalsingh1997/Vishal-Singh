import Link from "next/link"

import { FaGithub, FaLinkedin } from "react-icons/fa"
import { SiGmail } from "react-icons/si"

const socials = [
    { label: "GitHub", icon: <FaGithub />, path: "https://github.com/vishalsingh1997" },
    { label: "LinkedIn", icon: <FaLinkedin />, path: "https://www.linkedin.com/in/vishal-singh-56a9051b5/" },
    { label: "Email", icon: <SiGmail />, path: "mailto:vishal1997official@gmail.com" },
   
]
const Socials = ({ containerStyles, iconStyles }) => {
    return (
        <div className={containerStyles}>
            {socials.map((item, index) => {
                return <Link href={item.path} key={index} className={iconStyles} aria-label={item.label} target="_blank" rel="noopener noreferrer">  {item.icon} </Link>
            })}
        </div>
    )
}

export default Socials