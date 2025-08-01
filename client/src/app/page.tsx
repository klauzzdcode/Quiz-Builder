import QuizList from "@/components/quiz-list";
import Image from "next/image";

export default function Home() {
  return (
    <section className="w-full flex items-center justify-center p-6">
      <QuizList/>
    </section>
  );
}
