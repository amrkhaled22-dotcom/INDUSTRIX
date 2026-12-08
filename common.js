// Paste your Web App URL here after deploying Code.gs (it ends with /exec)
const API = "https://script.google.com/macros/s/AKfycby6o5x44qO2C_CWlGY_4hb3Lr4b16mp4cBxV0EohE56dfglbS_lc9tL0mYq63O-j34m/exec";

const LBL = { todo: "To do", doing: "In progress", done: "Done" };
const STEPS = {
  1: "Mechanical calculations",
  2: "Design (SolidWorks)",
  3: "Electrical calculations",
  4: "Simulation",
  5: "Controlling",
  6: "Manufacturing",
  7: "Operation"
};

// Initial data (from the task list + SolidWorks screenshots). It is shown on the site
// until the API is connected / the sheet is empty, and the admin page can import it
// into the sheet with the "Import starter tasks" button.
const SEED = [
  { id: "t1-1", step: 1, title: "Mechanical calculations for the components", desc: "", status: "done", owner: "", date: "", image: "" },

  { id: "e2-1", step: 2, title: "Conveyor frame design (base)", desc: "Main frame with ventilation slots, mounting holes and tab-and-slot joints.", status: "done", owner: "", date: "2026-11-27", image: "images/base-1.jpg|images/base-2.jpg|images/base-3.jpg" },
  { id: "e2-2", step: 2, title: "Roller design", desc: "Roller with shaft ends and chamfered edges.", status: "done", owner: "", date: "2026-11-27", image: "images/roller-1.jpg|images/roller-2.jpg" },
  { id: "e2-3", step: 2, title: "IR sensor holder", desc: "Holder with rib, chamfers and a mounting base.", status: "done", owner: "", date: "2026-11-27", image: "images/holder-1.jpg|images/holder-2.jpg|images/holder-3.jpg" },
  { id: "e2-4", step: 2, title: "Conveyor assembly (Assem4)", desc: "Frame assembled with the NEMA17 motor, the IR sensor and its holder.", status: "done", owner: "", date: "2026-11-27", image: "images/assembly-1.jpg|images/assembly-2.jpg|images/assembly-3.jpg|images/d-conv.jpg" },
  { id: "e2-5", step: 2, title: "Off-the-shelf component models", desc: "NEMA17 motor, LM393 IR sensor and servo models, ready for assembly.", status: "done", owner: "", date: "2026-11-27", image: "images/nema17.jpg|images/ir-sensor.jpg|images/servo-1.jpg|images/servo-2.jpg" },
  { id: "d2-1", step: 2, title: "Full line assembly (2525)", desc: "The complete project assembly in SolidWorks: conveyor, carriage mechanism, robot arm and frame.", status: "done", owner: "", date: "2026-12-07", image: "images/d-asm-1.jpg|images/d-asm-2.jpg|images/d-asm-3.jpg" },
  { id: "d2-2", step: 2, title: "Robotic arm assembly", desc: "Complete arm with dual manipulator and 140 mm shank. It takes the bottle from the gripper and moves it out of the line.", status: "done", owner: "", date: "2026-12-07", image: "images/d-arm-full.jpg" },
  { id: "d2-3", step: 2, title: "Gripper", desc: "Gripper with its stepper motor, used to hold the bottle.", status: "done", owner: "", date: "2026-12-07", image: "images/d-grip.jpg" },
  { id: "d2-4", step: 2, title: "Arm body and socket", desc: "robot_belt_arm main_body_v2 and socket_v2.", status: "done", owner: "", date: "2026-12-07", image: "images/d-arm-body.jpg|images/d-arm-socket.jpg" },
  { id: "d2-5", step: 2, title: "Arm links", desc: "Lever and lower_shank_140 of the robot arm.", status: "done", owner: "", date: "2026-12-07", image: "images/d-arm-lever.jpg|images/d-arm-shank.jpg" },
  { id: "d2-6", step: 2, title: "Rotate gear and GT2 pulley", desc: "Rotate gear of the arm and a GT2-20T timing pulley.", status: "done", owner: "", date: "2026-12-07", image: "images/d-arm-gear.jpg|images/d-pulley.jpg" },
  { id: "d2-7", step: 2, title: "Belt base", desc: "Base part of the belt mechanism.", status: "done", owner: "", date: "2026-12-07", image: "images/d-belt-base.jpg" },
  { id: "d2-8", step: 2, title: "Main frame", desc: "Rectangular frame with tab-and-slot joints and a cutout window.", status: "done", owner: "", date: "2026-12-07", image: "images/d-frame-1.jpg" },
  { id: "d2-9", step: 2, title: "Brackets and supports", desc: "Motor base plate, U-bracket, part 6552 and part 544 (guide rails).", status: "done", owner: "", date: "2026-12-07", image: "images/d-brackets-1.jpg|images/d-brackets-2.jpg|images/d-brackets-3.jpg|images/d-brackets-4.jpg" },
  { id: "d2-10", step: 2, title: "Lead screw and nuts", desc: "Ultra-precision lead screw (97783A170) with the T8 lead screw nut and a brass flange nut.", status: "done", owner: "", date: "2026-12-07", image: "images/d-screw.jpg|images/d-nut-1.jpg|images/d-nut-2.jpg" },
  { id: "d2-11", step: 2, title: "Ball and thrust bearings", desc: "F624ZZ and F686ZZ flanged bearings and a 51105 thrust bearing.", status: "done", owner: "", date: "2026-12-07", image: "images/d-bear-1.jpg|images/d-bear-2.jpg|images/d-bear-3.jpg" },
  { id: "d2-12", step: 2, title: "Mounted and linear bearings", desc: "5912K79 oil-embedded mounted sleeve bearings and a 3766N15 ball linear bearing.", status: "done", owner: "", date: "2026-12-07", image: "images/d-bear-4.jpg|images/d-bear-5.jpg|images/d-bear-6.jpg" },
  { id: "d2-13", step: 2, title: "Stepper motor and shaft coupling", desc: "6627T66 stepper motor and a 5395T211 set screw shaft coupling.", status: "done", owner: "", date: "2026-12-07", image: "images/d-motor.jpg|images/d-coupling.jpg" },
  { id: "t2-1", step: 2, title: "Full model of the U-shaped line, based on the approved drawing", desc: "", status: "doing", owner: "", date: "", image: "" },
  { id: "t2-2", step: 2, title: "Design the holders and the lead screw system", desc: "", status: "doing", owner: "", date: "", image: "" },
  { id: "t2-3", step: 2, title: "Design the stations: filling, capping and labeling", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t2-4", step: 2, title: "Design the robot arm and the storage area", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t2-5", step: 2, title: "Review the design with the doctor and get it approved", desc: "", status: "todo", owner: "", date: "", image: "" },

  { id: "t3-1", step: 3, title: "Electrical calculations", desc: "", status: "todo", owner: "", date: "", image: "" },

  { id: "t4-1", step: 4, title: "Static analysis on the holders and the lead screw frame", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t4-2", step: 4, title: "Topology optimization on the suitable parts", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t4-3", step: 4, title: "Update the design based on the analysis and optimization results", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "s4-1", step: 4, title: "Wokwi simulation of the full line (v5)", desc: "ESP32 with 4 A4988 stepper drivers, 2 servos, IR and limit sensors, level pot, START/STOP and an error LED. Pump and label motors are shown as lamps because Wokwi has no L298N part.", status: "done", owner: "", date: "2026-12-08", image: "images/sim-wokwi.jpg" },
  { id: "s4-2", step: 4, title: "Proteus simulation of the full line", desc: "", status: "todo", owner: "", date: "", image: "" },

  { id: "t5-1", step: 5, title: "Program the ESP32 with the line sequence: fill, cap, label, handoff", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t5-2", step: 5, title: "Connect the drivers, relays and sensor, and test them", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t5-3", step: 5, title: "Program the robot arm to pick and store", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t5-4", step: 5, title: "Show the line status on the LCD screen", desc: "", status: "todo", owner: "", date: "", image: "" },

  { id: "t6-1", step: 6, title: "List all the parts, the quantity and the details of each one", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t6-2", step: 6, title: "Decide which parts are 3D printed and how the rest are made", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t6-3", step: 6, title: "Prepare the execution drawings with tolerances", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t6-4", step: 6, title: "Make the wooden base; prepare the frame, rails and motor mounts", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t6-5", step: 6, title: "Laser cut the conveyor from acrylic", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t6-6", step: 6, title: "3D print the complex parts, including the topology optimization parts", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t6-7", step: 6, title: "Assemble and align the lead screw and rails", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t6-8", step: 6, title: "Install the motors, sensor and conveyors, and test the movement by hand", desc: "", status: "todo", owner: "", date: "", image: "" },

  { id: "t7-1", step: 7, title: "Apply the system and run the line", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t7-2", step: 7, title: "Tune and adjust the line until it works well", desc: "", status: "todo", owner: "", date: "", image: "" },
  { id: "t7-3", step: 7, title: "Test the full line with real bottles", desc: "", status: "todo", owner: "", date: "", image: "" }
];

const apiReady = () => API && !API.includes("PASTE_WEB_APP_URL_HERE");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const imgs = t => String(t.image || "").split("|").map(s => s.trim()).filter(Boolean);
const fmtDate = d => {
  const x = new Date(d + "T00:00:00");
  return isNaN(x) ? d : x.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};

// Returns { tasks, demo } — demo=true means the starter data is shown (API not connected or sheet empty)
async function loadTasks() {
  if (!apiReady()) return { tasks: SEED, demo: true };
  const r = await fetch(API);
  const j = await r.json();
  const tasks = (j.tasks || []).map(t => ({ ...t, step: Number(t.step) || 0 }));
  return tasks.length ? { tasks, demo: false } : { tasks: SEED, demo: true };
}
async function post(body) {
  const r = await fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) });
  return r.json();
}

function cardHTML(t, admin) {
  const im = imgs(t);
  const gal = im.length ? `<div class="gal" data-imgs="${esc(im.join("|"))}" data-title="${esc(t.title)}">
    <button class="main" type="button" data-open="0" aria-label="View image: ${esc(t.title)}"><img src="${esc(im[0])}" alt="${esc(t.title)}" loading="lazy"></button>
    ${im.length > 1 ? `<div class="thumbs">${im.map((u, i) => `<button type="button" data-open="${i}" aria-label="Image ${i + 1} of ${im.length}"><img src="${esc(u)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}</div>` : "";
  return `<article class="card">${gal}
  <div class="in"><span class="badge ${esc(t.status)}">${LBL[t.status] || ""}</span>
  <h3>${esc(t.title)}</h3>${t.desc ? `<p>${esc(t.desc)}</p>` : ""}
  <span class="meta">${[t.step && admin ? "Step " + esc(t.step) : "", esc(t.owner), t.date ? fmtDate(t.date) : ""].filter(Boolean).join(" • ")}</span>
  ${admin ? `<div class="acts"><button class="btn" data-edit="${esc(t.id)}">Edit</button><button class="btn" data-del="${esc(t.id)}">Delete</button></div>` : ""}</div></article>`;
}

function renderProgress(tasks) {
  const done = tasks.filter(t => t.status === "done").length;
  const p = tasks.length ? Math.round(done / tasks.length * 100) : 0;
  document.getElementById("fill").style.width = p + "%";
  document.getElementById("stat").textContent = tasks.length ? `${p}% — ${done} of ${tasks.length} tasks done` : "No tasks yet";
}

// Image lightbox (click any task image)
function initLightbox() {
  const d = document.createElement("dialog");
  d.className = "lb";
  d.innerHTML = `<button class="x" type="button" aria-label="Close">✕</button><button class="nav prev" type="button" aria-label="Previous">‹</button><img alt=""><button class="nav next" type="button" aria-label="Next">›</button><p></p>`;
  document.body.appendChild(d);
  let list = [], i = 0, title = "";
  const show = () => { d.querySelector("img").src = list[i]; d.querySelector("img").alt = title; d.querySelector("p").textContent = `${title} (${i + 1}/${list.length})`; d.classList.toggle("single", list.length < 2); };
  d.querySelector(".x").onclick = () => d.close();
  d.querySelector(".prev").onclick = () => { i = (i - 1 + list.length) % list.length; show(); };
  d.querySelector(".next").onclick = () => { i = (i + 1) % list.length; show(); };
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
  d.addEventListener("keydown", e => { if (e.key === "ArrowLeft") d.querySelector(".prev").click(); if (e.key === "ArrowRight") d.querySelector(".next").click(); });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-open]"); if (!b) return;
    const g = b.closest(".gal"); if (!g) return;
    list = g.dataset.imgs.split("|"); title = g.dataset.title; i = +b.dataset.open; show(); d.showModal();
  });
}
