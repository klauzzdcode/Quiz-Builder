import React from "react";
import QuizListCard from "./quiz-list-card";

const QuizList = () => {
  return (
    <ul className="w-full flex flex-wrap items-center justify-center gap-4 p-4">
      <QuizListCard quizId="1" title="Animal Planet" questionsNumber={20}/>
    </ul>
  );
};

export default QuizList;
