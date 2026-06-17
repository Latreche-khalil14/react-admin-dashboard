import React, { useState } from "react";
import FullCalendar from "@fullcalendar/react"; // FullCalendar Component
import dayGridPlugin from "@fullcalendar/daygrid"; // Month view plugin
import timeGridPlugin from "@fullcalendar/timegrid"; // Week/Day view plugin
import interactionPlugin from "@fullcalendar/interaction"; // User interactions (select, click, etc.)
import { Paper, Stack } from "@mui/material";
import { formatDate } from "@fullcalendar/core";
import "./calendar.css"; // Custom CSS for responsiveness

// Render content inside each event in the calendar
function renderEventContent(eventInfo) {
  return (
    <>
      <b>{eventInfo.timeText}</b>
      <i>{eventInfo.event.title}</i>
    </>
  );
}

// Render event inside the sidebar
function renderSidebarEvent(event) {
  return (
    <li key={event.id}>
      <b>
        {formatDate(event.start, {
          year: "numeric",
          month: "short",
          day: "numeric",
        })}
      </b>{" "}
      <i>{event.title}</i>
    </li>
  );
}

const Calendar = () => {
  // State for toggling weekends visibility
  const [weekendsVisible, setWeekendsVisible] = useState(true);

  // State to store all events
  const [currentEvents, setCurrentEvents] = useState([]);

  // Load initial events from localStorage or set a default one
  const [initialEvents] = useState(() => {
    const saved = localStorage.getItem("calendar_events");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse calendar events", e);
      }
    }
    return [
      {
        id: "initial-1",
        title: "Welcome to Calendar!",
        start: new Date().toISOString().split("T")[0],
      },
    ];
  });

  // Toggle weekends
  const handleWeekendsToggle = () => {
    setWeekendsVisible(!weekendsVisible);
  };

  // Unique event ID generator using timestamp and random string to avoid collisons
  const createEventId = () => {
    return String(Date.now() + Math.random().toString(36).substring(2, 9));
  };

  // Handle selecting date to create new event
  const handleDateSelect = (selectInfo) => {
    let title = prompt("Please enter a new title for your event");
    let calendarApi = selectInfo.view.calendar;

    calendarApi.unselect(); // clear date selection

    if (title) {
      calendarApi.addEvent({
        id: createEventId(),
        title,
        start: selectInfo.startStr,
        end: selectInfo.endStr,
        allDay: selectInfo.allDay,
      });
    }
  };

  // Handle clicking on an event to delete
  const handleEventClick = (clickInfo) => {
    if (
      confirm(
        `Are you sure you want to delete the event '${clickInfo.event.title}'?`
      )
    ) {
      clickInfo.event.remove();
    }
  };

  // Update state and save to localStorage whenever events change
  const handleEvents = (events) => {
    setCurrentEvents(events);

    const serialized = events.map((e) => ({
      id: e.id,
      title: e.title,
      start: e.startStr,
      end: e.endStr,
      allDay: e.allDay,
    }));
    
    localStorage.setItem("calendar_events", JSON.stringify(serialized));
  };

  return (
    <Stack direction={"row"} className="calendar-container">
      {/* Sidebar: Shows all events */}
      <Paper className="demo-app-sidebar">
        <h2 style={{ textAlign: "center" }}>
          All Events ({currentEvents.length})
        </h2>
        <ul>{currentEvents.map(renderSidebarEvent)}</ul>
      </Paper>

      {/* Main Calendar */}
      <div className="demo-app-main">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay",
          }}
          initialView="dayGridMonth"
          editable={true}
          selectable={true}
          selectMirror={true}
          dayMaxEvents={true}
          weekends={weekendsVisible}
          select={handleDateSelect}
          eventContent={renderEventContent}
          eventClick={handleEventClick}
          eventsSet={handleEvents}
          initialEvents={initialEvents}
        />
      </div>
    </Stack>
  );
};

export default Calendar;
