import { useState, useMemo } from "react";
import { Check, Circle, Plus, Trash2, GitCommit } from "lucide-react";

const STARTER_TASKS = [
  { id: "a1f9c2", text: "Configurar ambiente de desenvolvimento", done: true, ts: "09:12" },
  { id: "7be031", text: "Criar componentes da tela de login", done: true, ts: "10:47" },
  { id: "e40d18", text: "Revisar responsividade no mobile", done: false, ts: "13:05" },
  { id: "9c22aa", text: "Escrever testes da API de usuários", done: false, ts: "14:30" },
];

function randHash() {
  return Math.random().toString(16).slice(2, 8);
}

function nowTime() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export default function TaskLog() {
  const [tasks, setTasks] = useState(STARTER_TASKS);
  const [draft, setDraft] = useState("");
  const [filter, setFilter] = useState("all");

  const openCount = tasks.filter((t) => !t.done).length;
  const doneCount = tasks.length - openCount;

  const visible = useMemo(() => {
    if (filter === "open") return tasks.filter((t) => !t.done);
    if (filter === "done") return tasks.filter((t) => t.done);
    return tasks;
  }, [tasks, filter]);

  function addTask(e) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setTasks((prev) => [
      { id: randHash(), text, done: false, ts: nowTime() },
      ...prev,
    ]);
    setDraft("");
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function clearDone() {
    setTasks((prev) => prev.filter((t) => !t.done));
  }

  return (
    <div className="min-h-screen w-full bg-[#14171C] text-[#EDEFF2] flex justify-center px-4 py-10">
      <div className="w-full max-w-xl">
        <div className="flex items-center gap-2 mb-1">
          <GitCommit size={18} className="text-[#E8B04B]" />
          <h1 className="font-mono text-sm tracking-wide text-[#8B93A1]">
            ~/tasks.log
          </h1>
        </div>
        <div className="flex items-baseline justify-between mb-6">
          <p className="text-2xl font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Minhas tarefas
          </p>
          <p className="font-mono text-xs text-[#8B93A1]">
            {openCount} open · {doneCount} done
          </p>
        </div>

        <form onSubmit={addTask} className="flex items-center gap-2 mb-5 bg-[#1C2027] border border-[#2A2F38] rounded-lg px-3 py-2 focus-within:border-[#E8B04B] transition-colors">
          <span className="font-mono text-[#E8B04B] text-sm select-none">{">"}</span>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="nova tarefa..."
            className="flex-1 bg-transparent outline-none text-sm placeholder-[#5B616C] font-mono"
          />
          <button
            type="submit"
            className="flex items-center gap-1 text-xs font-mono px-2.5 py-1.5 rounded-md bg-[#E8B04B] text-[#14171C] font-medium hover:bg-[#f2c164] transition-colors disabled:opacity-40"
            disabled={!draft.trim()}
          >
            <Plus size={14} /> commit
          </button>
        </form>

        <div className="flex items-center gap-1 mb-4 font-mono text-xs">
          {["all", "open", "done"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                filter === f
                  ? "bg-[#242A33] text-[#EDEFF2]"
                  : "text-[#5B616C] hover:text-[#8B93A1]"
              }`}
            >
              {f}
            </button>
          ))}
          <div className="flex-1" />
          {doneCount > 0 && (
            <button
              onClick={clearDone}
              className="text-[#5B616C] hover:text-[#E2574C] transition-colors px-2 py-1"
            >
              limpar concluídas
            </button>
          )}
        </div>

        <div className="border border-[#2A2F38] rounded-lg overflow-hidden divide-y divide-[#2A2F38]">
          {visible.length === 0 && (
            <div className="px-4 py-8 text-center text-sm text-[#5B616C] font-mono">
              nada por aqui
            </div>
          )}
          {visible.map((t) => (
            <div
              key={t.id}
              className="flex items-center gap-3 px-3 py-3 bg-[#1C2027] hover:bg-[#20242D] transition-colors group"
            >
              <button
                onClick={() => toggleTask(t.id)}
                aria-label={t.done ? "marcar como pendente" : "marcar como concluída"}
                className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center border transition-colors ${
                  t.done
                    ? "bg-[#4FBD8B] border-[#4FBD8B] text-[#0E2A1E]"
                    : "border-[#5B616C] text-transparent hover:border-[#E8B04B]"
                }`}
              >
                <Check size={12} strokeWidth={3} />
              </button>

              <span
                className={`flex-1 text-sm ${
                  t.done ? "line-through text-[#5B616C]" : "text-[#EDEFF2]"
                }`}
              >
                {t.text}
              </span>

              <span className="font-mono text-[11px] text-[#5B616C] hidden sm:inline">
                #{t.id}
              </span>
              <span className="font-mono text-[11px] text-[#5B616C] w-10 text-right">
                {t.ts}
              </span>

              <button
                onClick={() => removeTask(t.id)}
                aria-label="remover tarefa"
                className="opacity-0 group-hover:opacity-100 text-[#5B616C] hover:text-[#E2574C] transition-all shrink-0"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-[11px] text-[#3D434D] font-mono">
          {tasks.length} commits registrados
        </p>
      </div>
    </div>
  );
}