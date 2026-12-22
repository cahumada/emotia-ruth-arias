import "./test.css";
import { TestExperience } from "@/features/test/TestExperience";
import { dmSans } from "@/lib/fonts";

export function TestPage() {
  return (
    <div className={`test-page ${dmSans.variable}`}>
      <TestExperience />
    </div>
  );
}
