import React, { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavBar from "../../components/navbar";
import "./style.css";
import { SwitchTransition, CSSTransition } from "react-transition-group";
import useTheme from "../../hooks/useTheme";
export default function Layout() {
  const location = useLocation();
  const nodeRef = useRef(null);

  let { isDark } = useTheme();

  useEffect(() => {
    let body = document.body;
    if (isDark) {
      body.classList.add("bg-dbg");
    } else {
      body.classList.remove("bg-dbg");
    }
  }, [isDark]);
  return (
    <div className={isDark ? "bg-dbg" : ""}>
      <NavBar />
      <SwitchTransition>
        <CSSTransition
          timeout={200}
          classNames="fade"
          key={location.pathname}
          nodeRef={nodeRef}
        >
          <div ref={nodeRef} className="max-w-6xl mx-auto p-3">
            <Outlet />
          </div>
        </CSSTransition>
      </SwitchTransition>
    </div>
  );
}
