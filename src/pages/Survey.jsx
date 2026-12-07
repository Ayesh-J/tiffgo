import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Save,
} from "lucide-react";
import tiffgoLogo from "../assets/tiffgo-logo.png";

const makeSurveyId = () =>
  `TG-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${
    Math.random().toString(36).slice(2, 6).toUpperCase()
  }`;

const sections = [
  {
    title: "Interview Details",
    subtitle: "Record the interview and respondent details.",
    fields: [
      {
        id: "executive",
        label: "Executive name",
        type: "text",
        required: true,
      },
      {
        id: "interviewLocation",
        label: "Interview location",
        type: "text",
        required: true,
      },
      { id: "workArea", label: "Work area / landmark", type: "text" },
      {
        id: "language",
        label: "Interview language",
        type: "single",
        options: ["English", "Hindi", "Marathi", "Konkani", "Other"],
      },
      {
        id: "respondentAge",
        label: "Is the respondent 18 or older?",
        type: "single",
        options: ["Yes", "No"],
        required: true,
      },
      {
        id: "respondentName",
        label: "Respondent code/name (optional)",
        type: "text",
      },
      {
        id: "phone",
        label: "Phone number (optional, only with consent)",
        type: "tel",
      },
      {
        id: "gender",
        label: "Gender (optional)",
        type: "single",
        options: ["Male", "Female", "Other", "Prefer not to say"],
      },
      { id: "occupation", label: "Occupation", type: "text" },
    ],
  },
  {
    title: "A. Current Food Habits",
    subtitle: "Understand the respondent's current food arrangements.",
    fields: [
      {
        id: "lunchSource",
        label: "1. Where do you usually get your lunch on working days?",
        type: "single",
        options: [
          "Bring food from home",
          "Cook myself",
          "Mess/tiffin service",
          "Restaurant/hotel",
          "Canteen",
          "Street food",
          "Skip lunch",
          "Other",
        ],
        other: true,
      },
      {
        id: "dinnerSource",
        label: "2. Where do you usually get your dinner?",
        type: "single",
        options: [
          "Bring food from home",
          "Cook myself",
          "Mess/tiffin service",
          "Restaurant/hotel",
          "Canteen",
          "Street food",
          "Skip dinner",
          "Other",
        ],
        other: true,
      },
      {
        id: "currentSpend",
        label: "3. Approximately how much do you currently spend per meal?",
        type: "twoMoney",
        labels: ["Lunch (₹)", "Dinner (₹)"],
        notSure: true,
      },
      {
        id: "mealDays",
        label:
          "4. How many days per week do you usually buy or need a prepared meal?",
        type: "single",
        options: ["1–2 days", "3–4 days", "5–6 days", "7 days"],
      },
      {
        id: "foodDifficulties",
        label:
          "5. What is the biggest difficulty with your current food arrangement? (Choose up to 2)",
        type: "multi",
        limit: 2,
        options: [
          "Too expensive",
          "Not filling enough",
          "Taste/quality",
          "Hygiene concern",
          "Too oily/unhealthy",
          "Too far away",
          "Delivery not available",
          "Timing",
          "Limited veg/non-veg choice",
          "No major problem",
          "Other",
        ],
        other: true,
      },
    ],
  },
  {
    title: "B. Meal Needs & Preferences",
    subtitle: "Understand meal preferences, expectations and timings.",
    fields: [
      {
        id: "mealInterest",
        label:
          "6. Which meals would you be interested in buying if they met your needs?",
        type: "single",
        options: [
          "Lunch only",
          "Dinner only",
          "Both lunch and dinner",
          "Neither / not interested",
        ],
      },
      {
        id: "foodPreference",
        label: "7. Which food preference best describes you?",
        type: "single",
        options: ["Vegetarian", "Non-vegetarian", "Eat both", "Other"],
        other: true,
      },
      {
        id: "nonVegPreference",
        label:
          "8. If non-vegetarian, what would you prefer? (Choose all that apply)",
        type: "multi",
        options: ["Chicken", "Fish", "Eggs", "Other", "Not applicable"],
        other: true,
      },
      {
        id: "thaliItems",
        label:
          "9. What would you expect in a regular thali? (Choose all that apply)",
        type: "multi",
        options: [
          "Rice",
          "Chapati",
          "Dal",
          "Vegetable",
          "Chicken curry",
          "Fish curry",
          "Paneer",
          "Salad/pickle",
          "Other",
        ],
        other: true,
      },
      {
        id: "mealPriorities",
        label:
          "10. What matters most when choosing a daily meal? (Choose up to 3)",
        type: "multi",
        limit: 3,
        options: [
          "Affordable price",
          "Taste",
          "Quantity / filling meal",
          "Hygiene",
          "Home-style food",
          "Nutrition",
          "Variety",
          "On-time delivery",
          "Convenient payment",
        ],
      },
      {
        id: "lunchTime",
        label: "11. Preferred lunch time",
        type: "single",
        options: ["11am–12pm", "12pm–1pm", "1pm–2pm", "After 2pm"],
      },
      {
        id: "dinnerTime",
        label: "11. Preferred dinner time",
        type: "single",
        options: ["6pm–7pm", "7pm–8pm", "8pm–9pm", "After 9pm"],
      },
    ],
  },
  {
    title: "C. Price & Purchase Intent",
    subtitle:
      "Validate pricing, purchase likelihood and subscription preferences.",
    fields: [
      {
        id: "reasonablePrice",
        label:
          "12. What price would you consider reasonable for a complete home-style thali?",
        type: "single",
        options: [
          "Below ₹70",
          "₹70–₹79",
          "₹80–₹89",
          "₹90–₹100",
          "Above ₹100",
          "Depends on menu/quantity",
        ],
      },
      {
        id: "tryLikelihood",
        label: "13. At ₹80–₹100 per meal, how likely are you to try TiffGo?",
        type: "single",
        options: [
          "Definitely would",
          "Probably would",
          "Not sure",
          "Probably would not",
          "Definitely would not",
        ],
      },
      {
        id: "paymentOption",
        label: "14. Which payment/subscription option would suit you best?",
        type: "single",
        options: [
          "Pay daily",
          "Weekly in advance",
          "Monthly in advance",
          "Flexible / depends on salary",
          "Other",
        ],
        other: true,
      },
      {
        id: "orderFrequency",
        label: "15. If you liked the food, how often might you order?",
        type: "single",
        options: [
          "Every working day",
          "3–4 days/week",
          "1–2 days/week",
          "Occasionally",
          "Not likely",
        ],
      },
      {
        id: "subscriptionType",
        label:
          "16. Would you prefer a fixed subscription or order only when needed?",
        type: "single",
        options: [
          "Fixed lunch subscription",
          "Fixed dinner subscription",
          "Both meals",
          "Order as needed",
          "Not sure",
        ],
      },
      {
        id: "trialMotivators",
        label:
          "17. What would make you try a new tiffin service? (Choose up to 2)",
        type: "multi",
        limit: 2,
        options: [
          "Free/discounted trial meal",
          "Sample tasting",
          "Recommendation from colleague",
          "Reliable delivery",
          "Better quantity",
          "Better price",
          "Menu variety",
          "Other",
        ],
        other: true,
      },
    ],
  },
  {
    title: "D. Delivery & Location",
    subtitle: "Understand where, when and how meals should be delivered.",
    fields: [
      {
        id: "deliveryPlace",
        label: "18. Where would you prefer to receive your meal?",
        type: "single",
        options: ["Workplace", "Home / room", "Common pickup point", "Other"],
        other: true,
      },
      {
        id: "deliveryArea",
        label:
          "19. Delivery area or nearest landmark (no full home address at this stage)",
        type: "text",
      },
      {
        id: "fixedWindow",
        label: "20. Would a fixed delivery window work for you?",
        type: "single",
        options: ["Yes", "No", "Depends on shift/work timing"],
      },
      {
        id: "preferredWindow",
        label: "Preferred delivery window",
        type: "text",
      },
      {
        id: "workSchedule",
        label: "21. What is your usual work schedule?",
        type: "single",
        options: ["Day shift", "Night shift", "Rotating shifts", "Other"],
        other: true,
      },
      { id: "weeklyOff", label: "Weekly off (if any)", type: "text" },
    ],
  },
  {
    title: "E. Interest & Follow-up",
    subtitle: "Record permission and optional feedback.",
    fields: [
      {
        id: "wantsContact",
        label:
          "22. Would you like to be contacted when TiffGo starts a trial or launch in your area?",
        type: "single",
        options: ["Yes", "No"],
      },
      {
        id: "contactMethod",
        label: "Preferred contact method",
        type: "single",
        options: ["Phone call", "WhatsApp"],
      },
      { id: "contactNumber", label: "Contact number", type: "tel" },
      {
        id: "contactPermission",
        label: "Permission to contact about TiffGo's trial/launch only",
        type: "single",
        options: ["Yes", "No"],
      },
      {
        id: "suggestions",
        label:
          "23. Any suggestion or concern about an affordable daily tiffin service?",
        type: "textarea",
      },
    ],
  },
  {
    title: "F. Executive Only",
    subtitle: "Complete this section after the interview.",
    fields: [
      {
        id: "outcome",
        label: "Interview outcome",
        type: "single",
        options: ["Completed", "Partial", "Refused", "Not eligible / under 18"],
        required: true,
      },
      {
        id: "classification",
        label: "Interest classification",
        type: "single",
        options: [
          "High (likely to try)",
          "Medium (unsure)",
          "Low (not interested)",
        ],
      },
      {
        id: "executiveNotes",
        label: "Notes / follow-up action",
        type: "textarea",
      },
    ],
  },
];

function Field({ field, value, onChange, answers }) {
  const [otherText, setOtherText] = useState("");

  if (
    field.id === "nonVegPreference" &&
    !["Non-vegetarian", "Eat both"].includes(answers.foodPreference)
  ) return null;
  if (
    ["contactMethod", "contactNumber", "contactPermission"].includes(
      field.id,
    ) && answers.wantsContact !== "Yes"
  ) return null;

  const inputClass =
    "w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100";
  const updateOther = (checked) => {
    const current = Array.isArray(value) ? value : [];
    onChange(
      checked ? [...current, "Other"] : current.filter((v) => v !== "Other"),
    );
  };

  return (
    <div className="mb-6">
      <label className="mb-3 block text-sm font-semibold leading-6 text-stone-800">
        {field.label}{" "}
        {field.required && <span className="text-red-500">*</span>}
      </label>

      {field.type === "text" || field.type === "tel" || field.type === "number"
        ? (
          <input
            className={inputClass}
            type={field.type}
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Enter response..."
          />
        )
        : null}

      {field.type === "textarea" && (
        <textarea
          className={`${inputClass} min-h-28 resize-y`}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter response..."
        />
      )}

      {field.type === "single" && (
        <div className="grid gap-2 sm:grid-cols-2">
          {field.options.map((option) => (
            <label
              key={option}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition ${
                value === option
                  ? "border-green-700 bg-green-50 text-green-900"
                  : "border-stone-200 bg-white"
              }`}
            >
              <input
                type="radio"
                name={field.id}
                checked={value === option}
                onChange={() => onChange(option)}
                className="accent-green-700"
              />
              {option}
            </label>
          ))}
        </div>
      )}

      {field.type === "multi" && (
        <>
          <div className="grid gap-2 sm:grid-cols-2">
            {field.options.map((option) => {
              const selected = (value || []).includes(option);
              const disabled = !selected && field.limit &&
                (value || []).length >= field.limit;
              return (
                <label
                  key={option}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition ${
                    selected
                      ? "border-green-700 bg-green-50 text-green-900"
                      : "border-stone-200 bg-white"
                  } ${disabled ? "cursor-not-allowed opacity-40" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    disabled={disabled}
                    onChange={(e) => {
                      const current = value || [];
                      onChange(
                        e.target.checked
                          ? [...current, option]
                          : current.filter((v) => v !== option),
                      );
                    }}
                    className="accent-green-700"
                  />
                  {option}
                </label>
              );
            })}
          </div>
          {field.limit && (
            <p className="mt-2 text-xs text-stone-500">
              Select up to {field.limit} options.
            </p>
          )}
          {field.other && (value || []).includes("Other") && (
            <input
              className={`${inputClass} mt-3`}
              value={answers[`${field.id}Other`] || ""}
              onChange={(e) =>
                onChangeOther(field.id, e.target.value, answers, onChange)}
              placeholder="Please specify..."
            />
          )}
        </>
      )}

      {field.type === "twoMoney" && (
        <div className="grid gap-3 sm:grid-cols-2">
          {field.labels.map((label, index) => (
            <div key={label}>
              <span className="mb-1 block text-xs text-stone-500">{label}</span>
              <input
                className={inputClass}
                type="number"
                min="0"
                value={value?.[index] || ""}
                onChange={(e) => {
                  const next = [...(value || ["", ""])];
                  next[index] = e.target.value;
                  onChange(next);
                }}
                placeholder="Amount in ₹"
              />
            </div>
          ))}
          <label className="flex items-center gap-2 text-sm text-stone-600 sm:col-span-2">
            <input
              type="checkbox"
              checked={value?.[2] === "yes"}
              onChange={(e) =>
                onChange([
                  ...(value || ["", ""]),
                  e.target.checked ? "yes" : "",
                ])}
              className="accent-green-700"
            />
            Not sure
          </label>
        </div>
      )}

      {field.other && field.type === "single" && value === "Other" && (
        <input
          className={`${inputClass} mt-3`}
          value={answers[`${field.id}Other`] || ""}
          onChange={(e) =>
            onChangeOther(field.id, e.target.value, answers, onChange)}
          placeholder="Please specify..."
        />
      )}
    </div>
  );
}

function onChangeOther(id, text, answers, onChange) {
  onChange({ ...answers, [`${id}Other`]: text });
}

export default function Survey() {
  const [searchParams] = useSearchParams();
  const executiveFromLink = searchParams.get("executive") || "";
  const [step, setStep] = useState(0);
  const [surveyId] = useState(makeSurveyId);
  const [answers, setAnswers] = useState({
    executive: executiveFromLink,
    surveyDate: new Date().toLocaleDateString("en-IN"),
    surveyTime: new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  });
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const progress = useMemo(
    () => Math.round(((step + 1) / sections.length) * 100),
    [step],
  );

  const update = (id, value) =>
    setAnswers((prev) => ({ ...prev, [id]: value }));

  const saveSurvey = async () => {
    if (saving) return;

    setSaving(true);
    setSaveError("");

    const record = {
      surveyId,
      submittedAt: new Date().toISOString(),
      executiveId: executiveFromLink || answers.executive || "UNASSIGNED",
      answers,
    };

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/surveys`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(record),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to save survey.");
      }

      setSubmitted(true);
    } catch (error) {
      console.error("Survey submission failed:", error);
      setSaveError(
        error.message === "Failed to fetch"
          ? "Cannot connect to the server. Check your internet connection or try again."
          : error.message,
      );
    } finally {
      setSaving(false);
    }
  };

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fff9ed] p-5">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-lg">
          <CheckCircle2 className="mx-auto text-green-700" size={58} />
          <h1 className="mt-5 font-heading text-2xl font-bold text-green-900">
            Survey saved!
          </h1>
          <p className="mt-2 text-sm text-stone-600">
            Survey ID: <strong>{surveyId}</strong>
          </p>
          <p className="mt-4 text-sm leading-6 text-stone-500">
            Your response has been successfully saved to the TiffGo central
            database.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-7 w-full rounded-xl bg-green-800 px-5 py-3 font-semibold text-white"
          >
            Start another survey
          </button>
        </div>
      </main>
    );
  }

  const section = sections[step];

  return (
    <main className="min-h-screen bg-[#fff9ed] px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <header className="mb-6 flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <img
              src={tiffgoLogo}
              alt="TiffGo"
              className="h-14 w-14 rounded-lg object-contain"
            />
            <div>
              <h1 className="font-heading text-lg font-extrabold text-green-900">
                Customer & Market Survey
              </h1>
              <p className="text-xs text-stone-500">
                Verna, Goa · Field interview form
              </p>
            </div>
          </div>
          <ClipboardList className="text-green-800" size={25} />
        </header>

        <div className="mb-5 rounded-2xl bg-white p-5 shadow-sm">
          <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
            <div>
              <p className="text-xs text-stone-500">Survey ID</p>
              <p className="mt-1 font-bold">{surveyId}</p>
            </div>
            <div>
              <p className="text-xs text-stone-500">Date</p>
              <p className="mt-1 font-bold">{answers.surveyDate}</p>
            </div>
            <div>
              <p className="text-xs text-stone-500">Time</p>
              <p className="mt-1 font-bold">{answers.surveyTime}</p>
            </div>
            <div>
              <p className="text-xs text-stone-500">Executive ID</p>
              <p className="mt-1 font-bold">
                {executiveFromLink || "Manual entry"}
              </p>
            </div>
          </div>
        </div>

        <div className="mb-5">
          <div className="mb-2 flex justify-between text-xs font-semibold text-stone-500">
            <span>Section {step + 1} of {sections.length}</span>
            <span>{progress}% complete</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-stone-200">
            <div
              className="h-full rounded-full bg-green-700 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-3 flex gap-1 overflow-x-auto pb-1">
            {sections.map((item, index) => (
              <button
                key={item.title}
                onClick={() => setStep(index)}
                className={`shrink-0 rounded-full px-3 py-2 text-xs font-semibold ${
                  index === step
                    ? "bg-green-800 text-white"
                    : index < step
                    ? "bg-green-100 text-green-800"
                    : "bg-white text-stone-500"
                }`}
              >
                {index === 0 ? "Details" : item.title.split(".")[0]}
              </button>
            ))}
          </div>
        </div>

        <section className="rounded-3xl bg-white p-5 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-green-700">
            TiffGo · Field Survey
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-stone-900">
            {section.title}
          </h2>
          <p className="mb-7 mt-2 text-sm leading-6 text-stone-500">
            {section.subtitle}
          </p>

          {step === 0 && (
            <div className="mb-7 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-stone-700">
              <strong>Introduction to read out</strong>
              <p className="mt-2">
                “We are researching everyday meal needs of people working in and
                around Verna. TiffGo is exploring affordable home-style lunch
                and dinner options. This is not an order or sales commitment.
                Taking part is voluntary; you may skip any question. Your
                answers will help us understand what people actually need.”
              </p>
            </div>
          )}

          {section.fields.map((field) => (
            <Field
              key={field.id}
              field={field}
              value={answers[field.id]}
              answers={answers}
              onChange={(value) => {
                if (
                  value && !Array.isArray(value) && typeof value === "object"
                ) setAnswers(value);
                else update(field.id, value);
              }}
            />
          ))}

          {step === 0 && answers.respondentAge === "No" && (
            <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
              This survey is intended for respondents aged 18 or older. Please
              mark the interview outcome as “Not eligible / under 18”.
            </div>
          )}
        </section>

        {saveError && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {saveError}
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            disabled={step === 0}
            onClick={() => setStep((s) => s - 1)}
            className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-3 text-sm font-semibold text-stone-700 disabled:opacity-40"
          >
            <ArrowLeft size={17} /> Previous
          </button>
          {step < sections.length - 1
            ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                className="flex items-center gap-2 rounded-xl bg-green-800 px-6 py-3 text-sm font-semibold text-white"
              >
                Next section <ArrowRight size={17} />
              </button>
            )
            : (
              <button
                onClick={saveSurvey}
                disabled={saving}
                className="flex items-center gap-2 rounded-xl bg-green-800 px-6 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {saving ? "Submitting..." : "Save survey"}
              </button>
            )}
        </div>
        <p className="mt-5 text-center text-xs text-stone-400">
          TiffGo – The Tiffin of Goa · Customer & Market Validation
        </p>
      </div>
    </main>
  );
}
