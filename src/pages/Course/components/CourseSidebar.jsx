import { NavLink } from "react-router-dom";
import {
  FaCheck,
  FaHome,
  FaLock,
  FaRegUserCircle,
} from "react-icons/fa";
import { PiStudentBold } from "react-icons/pi";

import { useAuth } from "../../../context/AuthContext.jsx";
import cl from "./CourseSidebar.module.css";

const CourseSidebar = ({
  isSidebarOpen,
  setIsSidebarOpen,
  lessons,
  onLessonSelect,
  hasProAccess = false,
  onUpgradeClick,
}) => {
  const { logOut } = useAuth();

  const completedOrCurrentCount = lessons.filter(l => l.isCompleted).length;

  const progressPercent = Math.round(
    (completedOrCurrentCount / lessons.length) * 100
  );

  const handleLessonKeyDown = (e, lesson, isLocked) => {
    if (isLocked) return;

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onLessonSelect(lesson.id);
    }
  };

  return (
    <aside className={`${cl.sidebar} ${isSidebarOpen ? cl.sidebarOpen : ""}`}>
      <nav className={cl.sideNav}>
        <ul className={cl.sideNavList}>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${cl.link} ${isActive ? cl.active : ""}`
              }
            >
              <FaHome />
              <p className={cl.sideNavText}>Home</p>
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${cl.link} ${isActive ? cl.active : ""}`
              }
            >
              <PiStudentBold />
              <p className={cl.sideNavText}>Courses</p>
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/my-learning"
              className={({ isActive }) =>
                `${cl.link} ${isActive ? cl.active : ""}`
              }
            >
              <FaRegUserCircle />
              <p className={cl.sideNavText}>My Learning</p>
            </NavLink>
          </li>

          
        </ul>
      </nav>

      <div className={cl.sidebarHeader}>
        <div>
          <h2 className={cl.sidebarTitle}>Tasty Python</h2>
          <p className={cl.sidebarSubtitle}>Course Progress</p>
        </div>
      </div>

      <div className={cl.progressInfo}>
        <span>
          {completedOrCurrentCount} of {lessons.length} Lessons
        </span>
        <span>{progressPercent}%</span>
      </div>

      <div className={cl.progressBar}>
        <div
          className={cl.progressFill}
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>

      <ul className={cl.lessonList}>
        {lessons.map((lesson, index) => {
          const isLocked = !lesson.is_free && !hasProAccess;
          const displayOrder = index + 1;

          return (
            <li
              key={lesson.id}
              className={`${cl.lessonItem} ${cl[lesson.status] || ""} ${
                isLocked ? cl.locked : ""
              }`}
              onClick={() => !isLocked && onLessonSelect(lesson.id)}
              onKeyDown={(e) => handleLessonKeyDown(e, lesson, isLocked)}
              role="button"
              tabIndex={isLocked ? -1 : 0}
              aria-disabled={isLocked}
              style={{ cursor: isLocked ? "not-allowed" : "pointer" }}
            >
              <div className={cl.lessonLeft}>
                <span className={`${cl.lessonIcon} ${lesson.isCompleted ? cl.completedIcon : ''}`}>
                  {lesson.isCompleted ? (
                    <FaCheck />
                  ) : isLocked ? (
                    <FaLock />
                  ) : (
                    <span className={cl.lessonDot}></span>
                  )}
                </span>

                <span>
                  {displayOrder}.
                  {/*{lesson.number || String(lesson.id).padStart(2, "0")}.{" "}*/}
                  {lesson.title}
                </span>
              </div>

              {lesson.status === "active" && (
                <span className={cl.currentBadge}>Current</span>
              )}

              {isLocked && <span className={cl.lockText}>Pro</span>}
            </li>
          );
        })}
      </ul>

      {!hasProAccess && (
        <button
          type="button"
          className={cl.buyBtn}
          onClick={onUpgradeClick}
        >
          Buy Full Course
        </button>
      )}

      <button type="button" className={cl.signOutBtn} onClick={logOut}>
        Sign Out
      </button>
    </aside>
  );
};

export default CourseSidebar;