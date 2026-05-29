"use client";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChefHat,
  ClipboardCheck,
  Clock3,
  Copy,
  Flame,
  HeartHandshake,
  Link2,
  ListChecks,
  MapPin,
  PartyPopper,
  Plus,
  Send,
  Sparkles,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";

type Step =
  | "home"
  | "create"
  | "invite"
  | "dashboard"
  | "meal"
  | "contribution"
  | "confirmation"
  | "checklist"
  | "feedback"
  | "progress";

type Meal = {
  name: string;
  cost: string;
  effort: string;
  collaboration: string;
  why: string;
  accent: string;
};

type Task = {
  id: string;
  section: "Ingredients" | "Prep" | "Cleanup";
  label: string;
  assignedTo?: string;
};

const steps: Step[] = [
  "home",
  "create",
  "invite",
  "dashboard",
  "meal",
  "contribution",
  "confirmation",
  "checklist",
  "feedback",
  "progress",
];

const stepLabels: Record<Step, string> = {
  home: "Welcome",
  create: "Create group",
  invite: "Invite",
  dashboard: "Dashboard",
  meal: "Meal",
  contribution: "Roles",
  confirmation: "Confirm",
  checklist: "Cook night",
  feedback: "Feedback",
  progress: "Next cook",
};

const invitees = ["Maya Chen", "Alex Johnson", "Priya Shah", "Ben Miller"];

const meals: Meal[] = [
  {
    name: "Dumpling Night",
    cost: "~$9/person",
    effort: "Medium",
    collaboration: "High",
    why: "Everyone folds and fills together.",
    accent: "bg-[#f4c75f]",
  },
  {
    name: "Taco Bar",
    cost: "~$7/person",
    effort: "Low",
    collaboration: "High",
    why: "Easy prep stations and flexible toppings.",
    accent: "bg-tomato",
  },
  {
    name: "Pasta + Salad Night",
    cost: "~$8/person",
    effort: "Low",
    collaboration: "Medium",
    why: "Simple roles for prep, cooking, and cleanup.",
    accent: "bg-basil",
  },
];

const tasks: Task[] = [
  { id: "tortillas", section: "Ingredients", label: "Tortillas", assignedTo: "Charlotte" },
  { id: "beans", section: "Ingredients", label: "Beans", assignedTo: "Alex" },
  { id: "cheese", section: "Ingredients", label: "Cheese" },
  { id: "salsa", section: "Ingredients", label: "Salsa", assignedTo: "Alex" },
  { id: "avocados", section: "Ingredients", label: "Avocados" },
  { id: "chop", section: "Prep", label: "Chop toppings", assignedTo: "Maya" },
  { id: "warm", section: "Prep", label: "Warm tortillas" },
  { id: "table", section: "Prep", label: "Set table", assignedTo: "Charlotte" },
  { id: "dishes", section: "Cleanup", label: "Wash dishes", assignedTo: "Priya" },
  { id: "counter", section: "Cleanup", label: "Clear counter", assignedTo: "Priya" },
  { id: "trash", section: "Cleanup", label: "Take out trash", assignedTo: "Ben" },
];

const checklistItems = [
  { id: "setup", time: "6:45 PM", label: "Host setup", owner: "Charlotte" },
  { id: "arrive", time: "7:00 PM", label: "Everyone arrives", owner: "Group" },
  { id: "prep", time: "7:10 PM", label: "Prep toppings", owner: "Maya" },
  { id: "assemble", time: "7:25 PM", label: "Assemble tacos", owner: "Group" },
  { id: "eat", time: "8:00 PM", label: "Eat together", owner: "Group" },
  { id: "cleanup", time: "8:45 PM", label: "Shared cleanup", owner: "Priya" },
];

const members = [
  { name: "Charlotte", status: "Host", tone: "bg-tomato text-white" },
  { name: "Maya", status: "Going", tone: "bg-basil text-white" },
  { name: "Alex", status: "Going", tone: "bg-basil text-white" },
  { name: "Priya", status: "Invited", tone: "bg-[#f4c75f] text-ink" },
  { name: "Ben", status: "Going", tone: "bg-basil text-white" },
];

const assignments = [
  "Charlotte: host + tortillas",
  "Maya: toppings prep",
  "Alex: beans + salsa",
  "Priya: cleanup lead",
  "Ben: drinks + trash",
];

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function Home() {
  const [step, setStep] = useState<Step>("home");
  const [selectedInvitees, setSelectedInvitees] = useState<string[]>(invitees);
  const [selectedMeal, setSelectedMeal] = useState("Taco Bar");
  const [claimedTasks, setClaimedTasks] = useState<string[]>(["cheese"]);
  const [completedItems, setCompletedItems] = useState<string[]>(["setup", "arrive"]);
  const [rating, setRating] = useState("Good");
  const [balance, setBalance] = useState("Mostly");
  const [again, setAgain] = useState("Yes");
  const [scheduled, setScheduled] = useState(false);

  const currentIndex = steps.indexOf(step);
  const selectedMealDetails = meals.find((meal) => meal.name === selectedMeal) ?? meals[1];
  const assignedRoleCount = 5 + claimedTasks.length;
  const cleanupCovered = tasks.filter(
    (task) =>
      task.section === "Cleanup" &&
      (task.assignedTo !== undefined || claimedTasks.includes(task.id)),
  ).length;

  const goTo = (nextStep: Step) => {
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    if (currentIndex > 0) {
      goTo(steps[currentIndex - 1]);
    }
  };

  const toggleInvitee = (name: string) => {
    setSelectedInvitees((current) =>
      current.includes(name)
        ? current.filter((invitee) => invitee !== name)
        : [...current, name],
    );
  };

  const toggleClaim = (taskId: string) => {
    setClaimedTasks((current) =>
      current.includes(taskId)
        ? current.filter((id) => id !== taskId)
        : current.length >= 2
          ? [current[1], taskId]
          : [...current, taskId],
    );
  };

  const toggleChecklist = (itemId: string) => {
    setCompletedItems((current) =>
      current.includes(itemId) ? current.filter((id) => id !== itemId) : [...current, itemId],
    );
  };

  const screen = useMemo(() => {
    switch (step) {
      case "home":
        return (
          <HomeScreen
            onCreate={() => goTo("create")}
            onSample={() => goTo("dashboard")}
          />
        );
      case "create":
        return <CreateGroupScreen onContinue={() => goTo("invite")} />;
      case "invite":
        return (
          <InviteScreen
            selectedInvitees={selectedInvitees}
            onToggleInvitee={toggleInvitee}
            onSend={() => goTo("dashboard")}
          />
        );
      case "dashboard":
        return <DashboardScreen onPlan={() => goTo("meal")} />;
      case "meal":
        return (
          <MealSelectionScreen
            selectedMeal={selectedMeal}
            onSelect={(meal) => {
              setSelectedMeal(meal);
              goTo("contribution");
            }}
          />
        );
      case "contribution":
        return (
          <ContributionScreen
            claimedTasks={claimedTasks}
            selectedMeal={selectedMealDetails}
            onToggleClaim={toggleClaim}
            onConfirm={() => goTo("confirmation")}
          />
        );
      case "confirmation":
        return (
          <ConfirmationScreen
            cleanupCovered={cleanupCovered}
            roleCount={assignedRoleCount}
            selectedMeal={selectedMealDetails}
            onChecklist={() => goTo("checklist")}
          />
        );
      case "checklist":
        return (
          <ChecklistScreen
            completedItems={completedItems}
            onToggleItem={toggleChecklist}
            onFinish={() => goTo("feedback")}
          />
        );
      case "feedback":
        return (
          <FeedbackScreen
            again={again}
            balance={balance}
            rating={rating}
            setAgain={setAgain}
            setBalance={setBalance}
            setRating={setRating}
            onSubmit={() => goTo("progress")}
          />
        );
      case "progress":
        return <ProgressScreen scheduled={scheduled} onSchedule={() => setScheduled(true)} />;
    }
  }, [
    again,
    assignedRoleCount,
    balance,
    cleanupCovered,
    claimedTasks,
    completedItems,
    rating,
    scheduled,
    selectedInviteeesKey(selectedInvitees),
    selectedMeal,
    selectedMealDetails,
    step,
  ]);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-cream shadow-2xl shadow-ink/10">
      <header className="sticky top-0 z-20 border-b border-ink/10 bg-cream/95 px-5 py-4 backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={goBack}
            disabled={currentIndex === 0}
            className={cx(
              "grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white text-ink shadow-sm transition",
              currentIndex === 0 && "opacity-0",
            )}
            aria-label="Go back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-basil">
              Step {currentIndex + 1} of {steps.length}
            </p>
            <p className="truncate text-sm font-semibold text-ink">{stepLabels[step]}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setScheduled(false);
              goTo("home");
            }}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white text-ink shadow-sm transition active:scale-95"
            aria-label="Reset prototype"
          >
            <ChefHat className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white">
          <div
            className="h-full rounded-full bg-tomato transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / steps.length) * 100}%` }}
          />
        </div>
      </header>

      <div className="flex-1 px-5 py-5">{screen}</div>
    </main>
  );
}

function selectedInviteeesKey(inviteesList: string[]) {
  return inviteesList.join("|");
}

function HomeScreen({ onCreate, onSample }: { onCreate: () => void; onSample: () => void }) {
  return (
    <section className="space-y-5">
      <div className="overflow-hidden rounded-lg bg-white shadow-soft">
        <div className="relative h-64">
          <img
            src="/images/cooktogether-taco-night.png"
            alt="Friends preparing a taco night together at a kitchen table"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5 pt-20 text-white">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-tomato">
              <Sparkles className="h-3.5 w-3.5" />
              Social cooking made repeatable
            </div>
            <h1 className="text-4xl font-black leading-none tracking-normal">CookTogether</h1>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-2xl font-black leading-tight text-ink">
            Turn dinner plans into a recurring ritual.
          </p>
          <p className="mt-3 text-base leading-7 text-ink/70">
            Plan low-cost cooking nights with people you already know.
          </p>
        </div>

        <div className="grid gap-3">
          <PrimaryButton icon={Plus} onClick={onCreate}>
            Create a cooking group
          </PrimaryButton>
          <SecondaryButton icon={UsersRound} onClick={onSample}>
            View sample group
          </SecondaryButton>
        </div>
      </div>
    </section>
  );
}

function CreateGroupScreen({ onContinue }: { onContinue: () => void }) {
  const [cadence, setCadence] = useState("Biweekly");

  return (
    <section className="space-y-5">
      <ScreenTitle
        eyebrow="New ritual"
        title="Create a cooking group"
        description="Charlotte is setting up a recurring dinner with acquaintances in Chicago."
      />

      <FieldCard label="Group name" value="Thursday Dinner Club" />
      <FieldCard label="Group type" value="Existing friends / acquaintances" />
      <FieldCard icon={MapPin} label="Location context" value="Chicago" />

      <div className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
        <p className="text-sm font-bold text-ink">Cadence</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["Weekly", "Biweekly", "Monthly"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCadence(item)}
              className={cx(
                "min-h-12 rounded-full border px-3 text-sm font-bold transition active:scale-95",
                cadence === item
                  ? "border-tomato bg-tomato text-white"
                  : "border-ink/10 bg-cream text-ink",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <FieldCard icon={CalendarDays} label="Preferred day" value="Thursday" compact />
        <FieldCard icon={Clock3} label="Preferred time" value="7:00 PM" compact />
      </div>

      <PrimaryButton icon={ArrowRight} onClick={onContinue}>
        Continue
      </PrimaryButton>
    </section>
  );
}

function InviteScreen({
  selectedInvitees,
  onToggleInvitee,
  onSend,
}: {
  selectedInvitees: string[];
  onToggleInvitee: (name: string) => void;
  onSend: () => void;
}) {
  return (
    <section className="space-y-5">
      <ScreenTitle
        eyebrow="Existing circle"
        title="Invite your acquaintances"
        description="CookTogether works best with people you already know."
      />

      <div className="space-y-3">
        {invitees.map((name) => {
          const selected = selectedInvitees.includes(name);

          return (
            <button
              key={name}
              type="button"
              onClick={() => onToggleInvitee(name)}
              className="flex min-h-16 w-full items-center justify-between rounded-lg border border-ink/10 bg-white p-4 text-left shadow-sm transition active:scale-[0.99]"
            >
              <div className="flex items-center gap-3">
                <Avatar name={name} />
                <div>
                  <p className="font-bold text-ink">{name}</p>
                  <p className="text-sm text-ink/60">Chicago acquaintance</p>
                </div>
              </div>
              <span
                className={cx(
                  "grid h-7 w-7 place-items-center rounded-full border",
                  selected ? "border-basil bg-basil text-white" : "border-ink/20 bg-cream",
                )}
              >
                {selected && <Check className="h-4 w-4" />}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="flex min-h-14 w-full items-center justify-between rounded-lg border border-dashed border-basil/50 bg-white p-4 text-left text-basil transition active:scale-[0.99]"
      >
        <span className="flex items-center gap-3 font-bold">
          <Link2 className="h-5 w-5" />
          Copy invite link
        </span>
        <Copy className="h-5 w-5" />
      </button>

      <PrimaryButton icon={Send} onClick={onSend}>
        Send invites
      </PrimaryButton>
    </section>
  );
}

function DashboardScreen({ onPlan }: { onPlan: () => void }) {
  return (
    <section className="space-y-5">
      <ScreenTitle
        eyebrow="Thursday Dinner Club"
        title="Your next cook is waiting"
        description="Biweekly Thursdays at 7:00 PM in Chicago."
      />

      <div className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-basil">
              Next session
            </p>
            <h2 className="mt-2 text-2xl font-black text-ink">Thursday, 7:00 PM</h2>
          </div>
          <div className="grid h-12 w-12 place-items-center rounded-full bg-tomato text-white">
            <CalendarDays className="h-6 w-6" />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <StatPill label="Cadence" value="Biweekly" />
          <StatPill label="City" value="Chicago" />
        </div>
      </div>

      <div className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
        <p className="text-sm font-bold text-ink">Members</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {members.map((member) => (
            <span
              key={member.name}
              className={cx(
                "inline-flex min-h-10 items-center gap-2 rounded-full px-3 py-2 text-sm font-bold",
                member.tone,
              )}
            >
              {member.name}
              <span className="text-xs opacity-80">{member.status}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-basil/20 bg-[#ecf6ee] p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-black text-basil">0 of 3 sessions completed</p>
            <p className="mt-1 text-sm leading-6 text-ink/70">
              Progress toward your first ritual milestone.
            </p>
          </div>
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-basil">
            <HeartHandshake className="h-7 w-7" />
          </div>
        </div>
      </div>

      <PrimaryButton icon={ChefHat} onClick={onPlan}>
        Plan first cook
      </PrimaryButton>
    </section>
  );
}

function MealSelectionScreen({
  selectedMeal,
  onSelect,
}: {
  selectedMeal: string;
  onSelect: (meal: string) => void;
}) {
  return (
    <section className="space-y-5">
      <ScreenTitle
        eyebrow="Meal picks"
        title="Choose an affordable shared meal"
        description="Three recommendations keep the planning decision easy."
      />

      <div className="space-y-3">
        {meals.map((meal) => {
          const selected = selectedMeal === meal.name;

          return (
            <button
              key={meal.name}
              type="button"
              onClick={() => onSelect(meal.name)}
              className={cx(
                "w-full overflow-hidden rounded-lg border bg-white text-left shadow-soft transition active:scale-[0.99]",
                selected ? "border-tomato" : "border-ink/10",
              )}
            >
              <div className="flex items-stretch">
                <div className={cx("w-2 shrink-0", meal.accent)} />
                <div className="min-w-0 flex-1 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-black text-ink">{meal.name}</h2>
                      <p className="mt-1 text-sm leading-6 text-ink/65">{meal.why}</p>
                    </div>
                    {selected && (
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-tomato text-white">
                        <Check className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <StatPill label="Cost" value={meal.cost} />
                    <StatPill label="Effort" value={meal.effort} />
                    <StatPill label="Collab" value={meal.collaboration} />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function ContributionScreen({
  claimedTasks,
  selectedMeal,
  onToggleClaim,
  onConfirm,
}: {
  claimedTasks: string[];
  selectedMeal: Meal;
  onToggleClaim: (id: string) => void;
  onConfirm: () => void;
}) {
  return (
    <section className="space-y-5">
      <ScreenTitle
        eyebrow="Shared hosting"
        title={`${selectedMeal.name} plan`}
        description="Prep, ingredients, and cleanup are distributed before anyone arrives."
      />

      <div className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
        <p className="text-sm font-bold text-ink">Mock assignments</p>
        <div className="mt-3 grid gap-2">
          {assignments.map((assignment) => (
            <div
              key={assignment}
              className="rounded-lg bg-cream px-3 py-2 text-sm font-semibold text-ink/75"
            >
              {assignment}
            </div>
          ))}
        </div>
      </div>

      {(["Ingredients", "Prep", "Cleanup"] as const).map((section) => (
        <div key={section} className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black uppercase tracking-[0.16em] text-ink/65">
              {section}
            </h2>
            <span className="text-xs font-bold text-basil">
              {tasks.filter((task) => task.section === section).length} tasks
            </span>
          </div>
          <div className="space-y-2">
            {tasks
              .filter((task) => task.section === section)
              .map((task) => {
                const claimed = claimedTasks.includes(task.id);
                const owner = task.assignedTo ?? (claimed ? "Charlotte" : undefined);

                return (
                  <div
                    key={task.id}
                    className="flex min-h-14 items-center justify-between gap-3 rounded-lg border border-ink/10 bg-white px-4 py-3 shadow-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-bold text-ink">{task.label}</p>
                      <p className="text-sm text-ink/60">
                        {owner ? `Assigned to ${owner}` : "Unclaimed"}
                      </p>
                    </div>
                    {task.assignedTo ? (
                      <span className="rounded-full bg-[#ecf6ee] px-3 py-1 text-xs font-bold text-basil">
                        Covered
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onToggleClaim(task.id)}
                        className={cx(
                          "min-h-10 rounded-full px-4 text-sm font-bold transition active:scale-95",
                          claimed ? "bg-basil text-white" : "bg-tomato text-white",
                        )}
                      >
                        {claimed ? "Claimed" : "Claim"}
                      </button>
                    )}
                  </div>
                );
              })}
          </div>
        </div>
      ))}

      <PrimaryButton icon={ClipboardCheck} onClick={onConfirm}>
        Confirm plan
      </PrimaryButton>
    </section>
  );
}

function ConfirmationScreen({
  cleanupCovered,
  roleCount,
  selectedMeal,
  onChecklist,
}: {
  cleanupCovered: number;
  roleCount: number;
  selectedMeal: Meal;
  onChecklist: () => void;
}) {
  return (
    <section className="space-y-5">
      <div className="rounded-lg bg-basil p-5 text-white shadow-soft">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-white/15">
          <PartyPopper className="h-8 w-8" />
        </div>
        <h1 className="mt-5 text-3xl font-black leading-tight">Your first cook is planned</h1>
        <p className="mt-3 leading-7 text-white/80">
          Thursday at 7:00 PM with a shared {selectedMeal.name} plan.
        </p>
      </div>

      <div className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
        <div className="grid grid-cols-2 gap-3">
          <StatPill label="Meal" value={selectedMeal.name} />
          <StatPill label="Cost" value={selectedMeal.cost} />
          <StatPill label="Attendees" value="5" />
          <StatPill label="Roles" value={`${roleCount}`} />
        </div>
      </div>

      <div className="rounded-lg border border-tomato/20 bg-[#fff1eb] p-4">
        <p className="font-black text-tomato">Participation summary</p>
        <div className="mt-3 grid gap-2 text-sm font-semibold text-ink/75">
          <p>5 attendees confirmed</p>
          <p>{roleCount} assigned roles</p>
          <p>{cleanupCovered} cleanup tasks covered</p>
        </div>
      </div>

      <PrimaryButton icon={ListChecks} onClick={onChecklist}>
        View cook night checklist
      </PrimaryButton>
    </section>
  );
}

function ChecklistScreen({
  completedItems,
  onToggleItem,
  onFinish,
}: {
  completedItems: string[];
  onToggleItem: (id: string) => void;
  onFinish: () => void;
}) {
  return (
    <section className="space-y-5">
      <ScreenTitle
        eyebrow="Cook night"
        title="Tonight's shared checklist"
        description="The plan turns into a simple timeline with visible ownership."
      />

      <div className="space-y-3">
        {checklistItems.map((item) => {
          const complete = completedItems.includes(item.id);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onToggleItem(item.id)}
              className="flex min-h-20 w-full items-center gap-4 rounded-lg border border-ink/10 bg-white p-4 text-left shadow-sm transition active:scale-[0.99]"
            >
              <span
                className={cx(
                  "grid h-10 w-10 shrink-0 place-items-center rounded-full border",
                  complete ? "border-basil bg-basil text-white" : "border-ink/15 bg-cream",
                )}
              >
                {complete ? <Check className="h-5 w-5" /> : <Clock3 className="h-5 w-5" />}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-black text-ink">{item.time}</p>
                  <p className="shrink-0 rounded-full bg-cream px-2 py-1 text-xs font-bold text-ink/65">
                    {item.owner}
                  </p>
                </div>
                <p className={cx("mt-1 text-sm text-ink/70", complete && "line-through")}>
                  {item.label}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-basil/20 bg-[#ecf6ee] p-4">
        <p className="font-black text-basil">
          {completedItems.length} of {checklistItems.length} moments complete
        </p>
        <p className="mt-1 text-sm leading-6 text-ink/70">Cleanup stays visible until the end.</p>
      </div>

      <PrimaryButton icon={Check} onClick={onFinish}>
        Finish session
      </PrimaryButton>
    </section>
  );
}

function FeedbackScreen({
  rating,
  balance,
  again,
  setRating,
  setBalance,
  setAgain,
  onSubmit,
}: {
  rating: string;
  balance: string;
  again: string;
  setRating: (value: string) => void;
  setBalance: (value: string) => void;
  setAgain: (value: string) => void;
  onSubmit: () => void;
}) {
  return (
    <section className="space-y-5">
      <ScreenTitle
        eyebrow="After dinner"
        title="How did Taco Night go?"
        description="A quick pulse check helps the next cook feel balanced."
      />

      <ChoiceGroup
        label="Overall feeling"
        options={["Loved it", "Good", "Okay"]}
        value={rating}
        onChange={setRating}
      />
      <ChoiceGroup
        label="Did participation feel balanced?"
        options={["Yes", "Mostly", "No"]}
        value={balance}
        onChange={setBalance}
      />
      <ChoiceGroup
        label="Would you cook with this group again?"
        options={["Yes", "Maybe", "No"]}
        value={again}
        onChange={setAgain}
      />

      <PrimaryButton icon={Send} onClick={onSubmit}>
        Submit feedback
      </PrimaryButton>
    </section>
  );
}

function ProgressScreen({
  scheduled,
  onSchedule,
}: {
  scheduled: boolean;
  onSchedule: () => void;
}) {
  return (
    <section className="space-y-5">
      <div className="rounded-lg bg-ink p-5 text-white shadow-soft">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#f4c75f]">
              Ritual progress
            </p>
            <h1 className="mt-2 text-4xl font-black leading-none">1 of 3</h1>
          </div>
          <div className="grid h-16 w-16 place-items-center rounded-full bg-basil text-white">
            <Flame className="h-8 w-8" />
          </div>
        </div>
        <p className="mt-4 leading-7 text-white/78">
          You are on your way to making this a ritual.
        </p>
      </div>

      <div className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-basil">
          Suggested next session
        </p>
        <h2 className="mt-2 text-2xl font-black text-ink">Thursday in two weeks</h2>
        <p className="mt-1 text-ink/65">7:00 PM with Thursday Dinner Club</p>
      </div>

      <div className="space-y-2">
        <h2 className="text-sm font-black uppercase tracking-[0.16em] text-ink/65">
          Suggested next meals
        </h2>
        <div className="grid gap-2">
          {["Pasta Night", "Dumpling Night", "Pizza Night"].map((meal) => (
            <div
              key={meal}
              className="flex min-h-14 items-center justify-between rounded-lg border border-ink/10 bg-white px-4 shadow-sm"
            >
              <span className="font-bold text-ink">{meal}</span>
              <ChefHat className="h-5 w-5 text-tomato" />
            </div>
          ))}
        </div>
      </div>

      <PrimaryButton icon={CalendarDays} onClick={onSchedule}>
        {scheduled ? "Next cook scheduled!" : "Schedule next cook"}
      </PrimaryButton>
    </section>
  );
}

function ScreenTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-sm font-black uppercase tracking-[0.18em] text-tomato">{eyebrow}</p>
      <h1 className="mt-2 text-3xl font-black leading-tight text-ink">{title}</h1>
      <p className="mt-3 text-base leading-7 text-ink/70">{description}</p>
    </div>
  );
}

function FieldCard({
  label,
  value,
  icon: Icon,
  compact,
}: {
  label: string;
  value: string;
  icon?: LucideIcon;
  compact?: boolean;
}) {
  return (
    <div
      className={cx(
        "rounded-lg border border-ink/10 bg-white shadow-soft",
        compact ? "p-3" : "p-4",
      )}
    >
      <div className="flex items-center gap-3">
        {Icon && (
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#ecf6ee] text-basil">
            <Icon className="h-5 w-5" />
          </span>
        )}
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink/45">{label}</p>
          <p className="mt-1 truncate text-lg font-black text-ink">{value}</p>
        </div>
      </div>
    </div>
  );
}

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-lg bg-cream px-3 py-2">
      <p className="truncate text-[11px] font-bold uppercase tracking-[0.14em] text-ink/45">
        {label}
      </p>
      <p className="mt-1 truncate text-sm font-black text-ink">{value}</p>
    </div>
  );
}

function ChoiceGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
      <p className="font-black text-ink">{label}</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={cx(
              "min-h-12 rounded-full border px-3 text-sm font-bold transition active:scale-95",
              value === option
                ? "border-tomato bg-tomato text-white"
                : "border-ink/10 bg-cream text-ink",
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-sm font-black text-white">
      {initials}
    </span>
  );
}

function PrimaryButton({
  children,
  icon: Icon,
  onClick,
}: {
  children: ReactNode;
  icon: LucideIcon;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-tomato px-5 text-base font-black text-white shadow-soft transition active:scale-[0.98]"
    >
      <Icon className="h-5 w-5" />
      <span>{children}</span>
    </button>
  );
}

function SecondaryButton({
  children,
  icon: Icon,
  onClick,
}: {
  children: ReactNode;
  icon: LucideIcon;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full border border-ink/10 bg-white px-5 text-base font-black text-ink shadow-sm transition active:scale-[0.98]"
    >
      <Icon className="h-5 w-5 text-basil" />
      <span>{children}</span>
    </button>
  );
}
