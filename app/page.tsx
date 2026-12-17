import TaskLayout, { metadata as taskMetadata } from "./task/layout";
import TaskEssay from "./task/TaskEssay";

export const metadata = taskMetadata;

export default function Home() {
  return (
    <TaskLayout>
      <TaskEssay />
    </TaskLayout>
  );
}
