import Navbar from "./components/Navbar";
import "./App.css";
import { MdOutlineArrowUpward } from "react-icons/md";
import { ImNewTab, ImMobile2 } from "react-icons/im";
import { MdDownload } from "react-icons/md";
import { BiSolidShow } from "react-icons/bi";
import { FaEyeSlash, FaTabletAlt } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { RiComputerLine } from "react-icons/ri";
import { toast } from "react-toastify";
import { FadeLoader } from "react-spinners";

import { useState } from "react";

import Editor from "@monaco-editor/react"; // for showing code in web
import { GoogleGenAI } from "@google/genai"; // ai

function App() {
  const [prompt, setPrompt] = useState("");
  const [isShowcode, setShowcode] = useState(false);
  const [webcode, setWebcode] = useState(
    `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="p-[10px]">
  <h1 class="text-[30px] font-[700]">Welcome to WebBuilder</h1>
</body>
</html>
  `
  );

  const [isOpenTab, setOpenTab] = useState(false);
  const [loading, setLoading] = useState(false);
  const [previewDevice, setPreviewDevice] = useState("desktop");

  const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY,
  });

  // ✅ Extract code safely
  function extractCode(response) {
    const match = response.match(/```(?:\w+)?\n?([\s\S]*?)```/);
    return match ? match[1].trim() : response.trim();
  }

  const downloadCode = () => {
    let filename = "webBuilderCode.html";
    let blob = new Blob([webcode], { type: "text/plain" });
    let url = URL.createObjectURL(blob);
    let a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
  };

  async function getResponse() {
    if (prompt === "") {
      toast.error("Plz enter prompt");
      return;
    }

    setLoading(true);

    const gemeni_text = `You are an expert frontend developer and UI/UX designer. The user will provide a detailed prompt describing what kind of website they want. Based on the user’s description, generate a fully working, production-ready website as a **single HTML file**. Use only **HTML, Tailwind CSS (via CDN)**, vanilla JavaScript, and GSAP (via CDN).  

Strict output rules:
- Return the website as a single fenced Markdown code block with the language tag.  
- Do NOT include any explanations, text, or extra code blocks outside that single block. Only the HTML file content.  

Technical requirements:
1. **Stack**: HTML + Tailwind CSS (via CDN) + vanilla JavaScript + GSAP (via CDN). Everything in one file.  
2. **Responsive**: Must be fully responsive (mobile, tablet, desktop) with modern grid and flex layouts.  
3. **Theme**: Default **dark mode**, but if the website type fits better in light mode, auto-select light mode. Include a **toggle button** to switch between dark and light themes.  
4. **Animations & Interactions**:  
   - GSAP scroll-based animations (fade, slide, stagger, parallax).  
   - Smooth hover effects with scale, shadow, and gradient transitions.  
   - Sticky navbar with subtle shadow on scroll.  
   - Animated gradient backgrounds or floating decorative shapes.  
5. **Visual richness**:  
   - Use high-quality **royalty-free images** (Unsplash via direct URLs).  
   - Apply **soft shadows, glassmorphism, or neumorphism** effects where suitable.  
   - Modern cards, rounded corners, gradient buttons, hover animations.  
6. **UI Sections** (as per user request):  
   - Sticky **Navbar** with logo + links + theme toggle.  
   - **Hero section** with headline, subheadline, CTA button, and background image/gradient.  
   - **Main content**: features grid, product showcase, gallery, blog cards, or whatever fits user’s request.  
   - **Call to Action** with strong button.  
   - **Footer** with the text: "Made with WebBuilder"  
7. **Code quality**: Clean, semantic HTML5, ARIA labels for accessibility, well-indented, professional Tailwind usage.  
8. **Performance**: Optimized. No external CSS/JS frameworks beyond Tailwind + GSAP. Use responsive images, gradients, inline SVGs, or Unsplash placeholders.  
Final instruction: Output only the single fenced Markdown code block with the full HTML file content. Nothing else.  

Website prompt: ${prompt}`;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash-001", // You can fall back to "gemini-pro" if this fails too often , so use gemini-2.5-flash or gemini-2.0-flash-001
        contents: gemeni_text,
      });

      const output = response.text;

      setWebcode(extractCode(output));

      console.log(output);

      setLoading(false);
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    }
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <h3 className="text-[30px] font-[700]">
          Create beautiful websites with{" "}
          <span className="bg-gradient-to-br from-violet-400  to-purple-600 bg-clip-text text-transparent">
            WebBuilder
          </span>
        </h3>
        <p className="mt-2 text-[16px] text-[#b3b3b3]">
          Describe your website and ai will code for you.
        </p>

        <div className="inputBox">
          <textarea
            onChange={(e) => {
              setPrompt(e.target.value);
            }}
            value={prompt}
            placeholder="describe your website in detail."
          ></textarea>
          {prompt !== "" ? (
            <>
              <button
                type="button"
                aria-label="Generate website"
                onClick={getResponse}
                className="sendIcon text-[20px] w-[30px] h-[30px] flex items-center justify-center bg-[#9933ff] rounded-full transition-all duration-300 hover:opacity-80"
              >
                <MdOutlineArrowUpward />
              </button>
            </>
          ) : (
            ""
          )}
        </div>

        <p className="text-[20px] font-bold ">
          Your AI-Genreated Website will appear here.
        </p>

        <div className="preview ">
          <div className="header w-full h-[70px] px-4">
            <h3 className="font-bold text-[14px] sm:text-[16px] whitespace-nowrap">
              Live Preview
            </h3>

            <div className="icons flex items-center">
              <button
                type="button"
                onClick={() => setOpenTab(true)}
                className="icon !w-[auto] !p-[12px] flex items-center gap-[10px]"
              >
                <span className="hidden sm:inline">Open in new Tab</span>{" "}
                <ImNewTab />
              </button>

              <button
                onClick={downloadCode}
                type="button"
                className="icon !w-[auto] !p-[12px] flex items-center gap-[10px]"
              >
                <span className="hidden sm:inline">Download</span>{" "}
                <MdDownload />
              </button>

              <div
                className="icon !w-[auto] !p-[12px] flex items-center gap-[10px]"
                onClick={() => setShowcode(!isShowcode)}
                role="button"
                tabIndex={0}
              >
                {isShowcode ? (
                  <>
                    <span className="hidden sm:inline">Hide code</span>{" "}
                    <FaEyeSlash />
                  </>
                ) : (
                  <>
                    <span className="hidden sm:inline">Show Code</span>{" "}
                    <BiSolidShow />
                  </>
                )}
              </div>
            </div>
          </div>

          {isShowcode ? (
            <>
              <div className="w-full h-[50vh] sm:h-[70vh] lg:h-full overflow-hidden">
                <Editor
                  height="100%"
                  defaultLanguage="html"
                  theme="vs-dark"
                  value={webcode}
                  onChange={(value) => setWebcode(value)}
                  options={{
                    fontSize: 15,
                    scrollBeyondLastLine: false,
                    padding: { top: 8 },
                    automaticLayout: true,
                  }}
                />
              </div>
            </>
          ) : (
            <>
              {loading ? (
                <div className="w-full h-full flex items-center justify-center flex-col">
                  <FadeLoader color="#9933ff" />
                  <h3 className="text-[23px] mt-4 font-semibold">
                    <span className="bg-gradient-to-br from-violet-400  to-purple-600 bg-clip-text text-transparent">
                      Generating
                    </span>{" "}
                    your website...
                  </h3>
                </div>
              ) : (
                <>
                  <iframe
                    srcDoc={webcode}
                    className="w-full bg-[white]"
                  ></iframe>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {isOpenTab ? (
        <>
          <div className="modelCon">
            <div className="modelBox text-black">
              <div className="header w-full px-[50px]  flex items-center justify-between ">
                <h3 className="font-bold">Preview</h3>

                <div className="icons flex items-center gap-4">
                  <button
                    type="button"
                    className={`icon ${
                      previewDevice === "desktop" ? "active" : ""
                    }`}
                    onClick={() => setPreviewDevice("desktop")}
                    aria-pressed={previewDevice === "desktop"}
                    title="Desktop preview"
                  >
                    <RiComputerLine />
                  </button>

                  <button
                    type="button"
                    className={`icon ${
                      previewDevice === "tablet" ? "active" : ""
                    }`}
                    onClick={() => setPreviewDevice("tablet")}
                    aria-pressed={previewDevice === "tablet"}
                    title="Tablet preview"
                  >
                    <FaTabletAlt />
                  </button>

                  <button
                    type="button"
                    className={`icon ${
                      previewDevice === "mobile" ? "active" : ""
                    }`}
                    onClick={() => setPreviewDevice("mobile")}
                    aria-pressed={previewDevice === "mobile"}
                    title="Mobile preview"
                  >
                    <ImMobile2 />
                  </button>
                </div>

                <div className="icons">
                  <button
                    type="button"
                    className="icon"
                    onClick={() => setOpenTab(false)}
                    aria-label="Close preview"
                  >
                    <IoMdClose />
                  </button>
                </div>
              </div>

              <div className="w-full h-full flex items-center justify-center p-2">
                <div
                  className="device-frame"
                  style={
                    previewDevice === "desktop"
                      ? { width: "100%", height: "calc(100vh - 200px)" }
                      : previewDevice === "tablet"
                      ? { width: "820px", height: "calc(100vh - 240px)" }
                      : { width: "390px", height: "calc(100vh - 240px)" }
                  }
                >
                  <iframe
                    srcDoc={webcode}
                    className="w-full h-full"
                    title="Preview"
                    style={{
                      border: "1px solid var(--color-border)",
                      borderRadius: 8,
                    }}
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        ""
      )}
    </>
  );
}

export default App;
