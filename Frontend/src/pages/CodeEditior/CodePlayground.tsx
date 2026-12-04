import { useState } from "react";
import { Play, RotateCcw, Code2, Terminal, Circle } from "lucide-react";

import { Button } from "../../../@/components/ui/button";

import CodeEditor from "@/components/code-editor/CodeEditor";
import OutputPanel from "@/components/code-editor/OutputPanel";
import { executeCode } from "@/components/code-editor/executeCode";

import {
  languageOptions,
  type Language,
} from "@/components/code-editor/languages";

import { executePython } from "../../components/code-editor/pythonRuntime";
import { executeTypeScript } from "../../components/code-editor/typescriptRuntime";

const codeTemplates: Record<Language, string> = {
  javascript: `const greet = (name) => {
  return \`Hello, \${name}!\`;
};

console.log(greet("DevAtlas"));
console.log(2 + 3);`,

  typescript: `interface User {
  name: string;
  age: number;
}

const greet = (user: User): string => {
  return \`Hello, \${user.name}! You are \${user.age} years old.\`;
};

const user: User = {
  name: "DevAtlas",
  age: 25,
};

console.log(greet(user));
console.log("10 + 20 =", 10 + 20);`,

  python: `def greet(name):
    return f"Hello, {name}!"

name = "DevAtlas"
print(greet(name))
print("10 + 20 =", 10 + 20)`,
};

const CodePlayground = () => {
  const [language, setLanguage] = useState<Language>("javascript");
  const [code, setCode] = useState(codeTemplates.javascript);

  const [output, setOutput] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const selectedLanguage = languageOptions.find(
    (option) => option.value === language,
  );

  const runCode = async () => {
    if (isRunning) return;

    setIsRunning(true);
    setOutput([]);
    setError(null);

    try {
      let result: {
        output: string[];
        error: string | null;
      };

      switch (language) {
        case "javascript":
          result = await executeCode(code);
          break;

        case "typescript":
          result = await executeTypeScript(code);
          break;

        case "python":
          result = await executePython(code);
          break;

        default:
          result = {
            output: [],
            error: "Unsupported language.",
          };
      }

      setOutput(result.output);
      setError(result.error);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Execution failed.");
    } finally {
      setIsRunning(false);
    }
  };

  const resetCode = () => {
    setCode(codeTemplates[language]);
    setOutput([]);
    setError(null);
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setCode(codeTemplates[lang]);
    setOutput([]);
    setError(null);
  };

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-lg border border-[#5E6AD2]/20 bg-[#5E6AD2]/10">
              <Code2 className="size-4 text-[#9BA3FF]" />
            </div>

            <h1 className="text-xl font-semibold tracking-tight text-slate-100">
              Code Playground
            </h1>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Write, execute, and experiment with code in your workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value as Language)}
              className="h-9 min-w-33.75 cursor-pointer appearance-none rounded-md border border-white/10 bg-[#111B27] py-1.5 pl-3 pr-9 text-sm text-slate-200 outline-none transition-colors hover:border-white/20 focus:border-[#5E6AD2]"
            >
              {languageOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500">
              ▼
            </span>
          </div>

          <Button
            variant="outline"
            onClick={resetCode}
            disabled={isRunning}
            className="h-9 border-white/10 bg-transparent px-3 text-slate-300 hover:border-white/20 hover:bg-white/5 hover:text-white"
          >
            <RotateCcw className="mr-2 size-3.5" />
            Reset
          </Button>

          <Button
            onClick={runCode}
            disabled={isRunning}
            className="h-9 bg-[#5E6AD2] px-4 text-white shadow-sm shadow-[#5E6AD2]/20 transition-colors hover:bg-[#505BC0]"
          >
            <Play className="mr-2 size-3.5 fill-current" />
            {isRunning ? "Running..." : "Run Code"}
          </Button>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-white/10 bg-[#0D151F] shadow-xl shadow-black/10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 bg-[#101A26] px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <Circle className="size-2.5 fill-[#F87171] text-[#F87171]" />
              <Circle className="size-2.5 fill-[#FBBF24] text-[#FBBF24]" />
              <Circle className="size-2.5 fill-[#4ADE80] text-[#4ADE80]" />
            </div>

            <div className="h-4 w-px bg-white/10" />

            <div className="flex items-center gap-2">
              <Code2 className="size-3.5 text-slate-500" />

              <span className="text-xs font-medium text-slate-300">
                main.
                {language === "typescript"
                  ? "ts"
                  : language === "python"
                    ? "py"
                    : "js"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-emerald-400" />

            <span className="text-[11px] text-slate-500">
              {selectedLanguage?.label ?? language}
            </span>
          </div>
        </div>

        <div className="min-w-0 bg-[#0B111A]">
          <CodeEditor
            value={code}
            onChange={setCode}
            height="480px"
            language={language}
          />
        </div>

        <div className="flex items-center justify-between border-t border-white/8 bg-[#101A26] px-4 py-2">
          <span className="text-[11px] text-slate-500">DevAtlas Editor</span>

          <span className="text-[11px] text-slate-500">
            {code.split("\n").length} lines
          </span>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-white/10 bg-[#0D151F]">
        <div className="flex items-center justify-between border-b border-white/8 bg-[#101A26] px-4 py-3">
          <div className="flex items-center gap-2">
            <Terminal className="size-4 text-slate-400" />

            <h2 className="text-sm font-medium text-slate-200">
              Console Output
            </h2>
          </div>

          <span className="text-[11px] text-slate-500">
            {isRunning ? "Executing..." : "Ready"}
          </span>
        </div>

        <div className="min-h-30 bg-[#0B111A] p-4">
          <OutputPanel output={output} error={error} />
        </div>
      </section>
    </div>
  );
};

export default CodePlayground;
