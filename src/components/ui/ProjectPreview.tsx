import { lazy, memo, Suspense } from "react";
import {
  AlertCircle,
  CalendarDays,
  Check,
  MapPin,
} from "lucide-react";
import type { Project } from "../../content/projects";

const roomSchedule = [
  { hour: "09:00", times: ["Open", "Reserved", "Open"] },
  { hour: "11:00", times: ["Reserved", "Open", "Open"] },
  { hour: "14:00", times: ["Open", "Conflict", "Reserved"] },
  { hour: "15:00", times: ["Open", "Open", "Reserved"] },
  { hour: "16:00", times: ["Reserved", "Open", "Open"] },
] as const;

function RoomPlan() {
  return (
    <svg className="booking-plan" viewBox="0 0 200 72" aria-hidden="true">
      <path d="M0 18h200M0 36h200M0 54h200M20 0v72M40 0v72M60 0v72M80 0v72M100 0v72M120 0v72M140 0v72M160 0v72M180 0v72"
        fill="none" stroke="#b99a7c" opacity=".45" />
      <path d="M18 12h164v48H18z M66 12v48m74-48v48m-74-16H18m122 0h42"
        fill="none" stroke="#60422f" strokeWidth="2" />
      <rect x="67" y="13" width="72" height="46" fill="#e8ceB5" />
      <path d="M89 27h28v18H89z M84 30h3v12h-3zm35 0h3v12h-3zM95 22h16v3H95zm0 25h16v3H95z"
        fill="none" stroke="#753417" strokeWidth="2" />
      <circle cx="131" cy="20" r="3" fill="#9e4a24" />
    </svg>
  );
}

const StudioBooking = memo(function StudioBooking() {
  return (
    <div className="booking-preview">
      <div className="booking-context">
        <div>
          <p className="preview-eyebrow"><MapPin size={13} aria-hidden="true" /> Campus studios · Selected room</p>
          <p className="preview-app-heading">Studio 02</p>
        </div>
        <div className="booking-date"><CalendarDays size={15} aria-hidden="true" /> 19–21 May · Local time</div>
      </div>

      <div className="booking-layout">
        <div className="booking-calendar">
          <table>
            <caption>Room availability</caption>
            <thead>
              <tr>
                <th scope="col">Time</th>
                <th scope="col">Tue <span>19</span></th>
                <th scope="col" className="booking-current-day">Wed <span>20</span></th>
                <th scope="col">Thu <span>21</span></th>
              </tr>
            </thead>
            <tbody>
              {roomSchedule.map(({ hour, times }) => (
                <tr key={hour}>
                  <th scope="row">{hour}</th>
                  {times.map((status, index) => (
                    <td key={index}>
                      <span className="booking-slot" data-status={status.toLowerCase()}
                        data-alternative={hour === "15:00" && index === 1 ? "" : undefined}
                      >{status}{hour === "15:00" && index === 1 && <span className="sr-only"> · Suggested slot</span>}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="booking-summary">
          <p className="preview-eyebrow">Reservation summary</p>
          <RoomPlan />
          <dl>
            <div><dt>Room</dt><dd>Studio 02</dd></div>
            <div><dt>Selected</dt><dd>Wed 20 · 14:00</dd></div>
          </dl>
          <div className="booking-conflict">
            <AlertCircle size={15} aria-hidden="true" />
            <div><strong>Booking conflict</strong><p>Another reservation took this slot.</p></div>
          </div>
          <p className="booking-next"><Check size={14} aria-hidden="true" /> Next available at 15:00</p>
        </div>
      </div>
      <p className="booking-policy"><strong>Reservation rule</strong> Only one request can hold the same room and time.</p>
    </div>
  );
});

const ProjectStudies = lazy(() => import("./ProjectStudies"));

export function ProjectPreview({ project }: { project: Project }) {
  const lead = project.id === "studio-booking";
  return (
    <figure
      id="project-preview"
      className="project-preview"
      tabIndex={-1}
      aria-labelledby="project-preview-caption"
      aria-describedby="project-preview-description"
    >
      <div className="project-preview-aperture" data-project-preview-aperture data-project={project.id}>
        <div className="preview-toolbar">
          <div><i aria-hidden="true" /><span>{project.title}</span></div>
          <span>{lead ? "Schedule" : "Concept workspace"}</span>
        </div>
        <div className="preview-content">
          {/* The lead layout reserves its natural dimensions at zoom and narrow widths. */}
          <div className="preview-content-layer" aria-hidden={!lead} inert={!lead}>
            <StudioBooking />
          </div>
          {!lead && (
            <div className="preview-content-layer">
              <Suspense fallback={<p className="preview-loading" role="status">Loading concept…</p>}>
                <ProjectStudies id={project.id} />
              </Suspense>
            </div>
          )}
        </div>
      </div>
      <figcaption id="project-preview-caption">
        Illustrative interface <span>{lead ? "Sample booking scenario" : "Authored sample workflow"}</span>
      </figcaption>
      <span id="project-preview-description" className="sr-only">{project.preview.description}</span>
    </figure>
  );
}

