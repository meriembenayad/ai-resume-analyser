import Navbar from "~/components/Navbar";
import type { Route } from "./+types/home";
import { resumes } from "constants/index";
import ResumeCard from "~/components/ResumeCard";
import { usePuterStore } from "~/lib/puter"
import { useEffect } from "react";
import { useNavigate } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "AI Resume Analyser" },
    { name: "description", content: "Analyse your Resume to get to your dream job!" },
  ];
}

export default function Home() {
  const { auth } = usePuterStore()
  const navigate = useNavigate()
  
  useEffect(() => {
	if(!auth.isAuthenticated) navigate('/auth?next=/')
  }, [auth.isAuthenticated])

  return <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen  items-center justify-center">
	<Navbar />
	<section className="main-section">
		<div className="page-heading py-16">
			<h1>Track your Application & Resume Ratings</h1>
			<h2>Review your submissions and check AI-powered feedback.</h2>
		</div>
		
		{resumes.length > 0 && (
			<div className="resumes-section">
				{resumes.map((resume) => (
					<ResumeCard key={resume.id} resume={resume} />
				))}
			</div>		
		)}
	</section>
	
  </main>;
}
