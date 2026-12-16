[text](../Videos/CommodityIQ_Final_Submission/evidence.zip)# ECOTRACK
## Waste Management and Recycling System

**Course:** INSY 8322 – Web Technology and Internet  
**Student:** Manzi Kevin  
**Student ID:** 28242  
**Lecturer:** Patrick DUSHIMIMANA  
**Project:** EcoTrack Waste Management System

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Project Objectives](#2-project-objectives)
3. [Technologies Used](#3-technologies-used)
4. [System Architecture](#4-system-architecture)
5. [Application Requirements and Evidence](#5-application-requirements-and-evidence)
   - [R1 – API Configuration and Services](#51-r1--api-configuration-and-services)
   - [R2 – Navigation and Routing](#52-r2--navigation-and-routing)
   - [R3 – Waste Types Management](#53-r3--waste-types-management)
   - [R4 – Collection Areas Management](#54-r4--collection-areas-management)
   - [R5 – Residents Management](#55-r5--residents-management)
   - [R6 – Resident Search](#56-r6--resident-search)
   - [R7 – Collectors Management](#57-r7--collectors-management)
   - [R8 – Collector Details](#58-r8--collector-details)
   - [R9 – Collector Assignments](#59-r9--collector-assignments)
   - [R10 – Collection Requests List and Status Filter](#510-r10--collection-requests-list-and-status-filter)
   - [R11 – Creating Collection Requests](#511-r11--creating-collection-requests)
   - [R12 – Collection Request Status and Deletion](#512-r12--collection-request-status-and-deletion)
   - [R13 – Recording Collected Waste](#513-r13--recording-collected-waste)
   - [R14 – Resident Waste Record History](#514-r14--resident-waste-record-history)
   - [B1 – Dashboard Statistics](#515-b1--dashboard-statistics)
   - [B2 – Collection Request Date Range Filter](#516-b2--collection-request-date-range-filter)
6. [Frontend Project Structure](#6-frontend-project-structure)
7. [How to Run the Application](#7-how-to-run-the-application)
8. [Testing Summary](#8-testing-summary)
9. [Repositories](#9-repositories)
10. [Conclusion](#10-conclusion)

---

## 1. Project Overview

EcoTrack is a web-based waste management and recycling platform designed to help organize residents, waste collectors, collection areas, waste types, collection requests, and collected waste records. It provides a centralized interface for managing waste collection activities and viewing information stored by the backend.

The frontend was developed with React and communicates with a Spring Boot backend through REST APIs. The backend manages application rules and data persistence using PostgreSQL. Axios is used for HTTP communication, and React Router provides navigation between application pages.

## 2. Project Objectives

The main objectives of EcoTrack are to:

- Manage residents and their contact information.
- Register and manage waste collectors.
- Maintain waste types and collection areas.
- Assign waste types and collection areas to collectors.
- Create, view, filter, and manage collection requests.
- Apply valid collection-request status transitions.
- Record waste materials collected for completed requests.
- View waste-record history for individual residents.
- Present key system information through dashboard statistics.

## 3. Technologies Used

| Technology | Role in the project |
|---|---|
| React | Builds the interactive user interface using components. |
| JavaScript | Implements frontend behaviour and application logic. |
| Vite | Runs the frontend development server and build process. |
| Axios | Sends HTTP requests to the backend REST API. |
| React Router | Provides page navigation and URL-based routes. |
| Java | Backend programming language. |
| Spring Boot | Implements REST endpoints and backend business logic. |
| PostgreSQL | Stores application data persistently. |
| Git and GitHub | Track source-code changes and host the repositories. |

## 4. System Architecture

EcoTrack uses a client–server architecture:

1. A user opens a page and performs an action in the React frontend.
2. A page calls the appropriate entity service in `src/services/`.
3. The service uses the shared Axios configuration in `src/api/api.js` to send an HTTP request to the Spring Boot API.
4. The backend validates the request, applies business rules, and reads or updates PostgreSQL data.
5. The backend returns data or a response message.
6. The frontend displays the returned information or success/error message.

**Data flow:** User interface → Axios service → Spring Boot REST API → PostgreSQL database → API response → User interface.

## 5. Application Requirements and Evidence

The following sections describe the implemented requirements. Each screenshot is stored in the `screenshots/` directory and is displayed below its explanation. The images are part of this repository so that they appear directly in the GitHub README.

### 5.1 R1 – API Configuration and Services

The frontend uses one shared Axios configuration to define the backend API base URL and common request behaviour. Entity-specific service files group API calls for waste types, collection areas, residents, collectors, collection requests, and waste records. This keeps HTTP communication separate from page components and makes the application easier to maintain.

**Main implementation files:**

- `src/api/api.js`
- `src/services/wasteTypeService.js`
- `src/services/collectionAreaService.js`
- `src/services/residentService.js`
- `src/services/collectorService.js`
- `src/services/collectionRequestService.js`
- `src/services/wasteRecordService.js`

*No separate R1 screenshot was included in the supplied evidence archive; this requirement is described by its implementation files.*

### 5.2 R2 – Navigation and Routing

React Router is used to navigate between the home page and the main application modules. The shared layout provides navigation links, while routes load the corresponding page component. A not-found page handles unknown routes.

**Main implementation files:** `src/App.jsx`, `src/main.jsx`, and `src/components/Layout.jsx`.

*No separate R2 screenshot was included in the supplied evidence archive; this requirement is described by its implementation files.*

### 5.3 R3 – Waste Types Management

The waste types module supports viewing, creating, updating, and deleting waste types. The screenshots below demonstrate the CRUD operations and the responses displayed by the application.

#### Evidence 1 – Viewing waste types

This screenshot demonstrates the waste types list loaded from the backend and displayed in the frontend.

![Waste types list](screenshots/R3_01_Waste_Types_Read_Success.png)

#### Evidence 2 – Creating a waste type

This screenshot demonstrates a new waste type being submitted and successfully added.

![Waste type creation](screenshots/R3_02_Waste_Type_Create_Success.png)

#### Evidence 3 – Updating a waste type

This screenshot demonstrates editing an existing waste type and receiving a successful response.

![Waste type update](screenshots/R3_03_Waste_Type_Update_Success.png)

#### Evidence 4 – Deleting a waste type

This screenshot demonstrates deleting a waste type from the system.

![Waste type deletion](screenshots/R3_04_Waste_Type_Delete_Success.png)

### 5.4 R4 – Collection Areas Management

The collection areas module displays collection areas retrieved from the backend and allows users to filter the list to show available areas.

#### Evidence 1 – Viewing all collection areas

This screenshot demonstrates the collection areas available in the system.

![All collection areas](screenshots/R4_01_All_Collection_Areas_Filter.png)

#### Evidence 2 – Filtering free collection areas

This screenshot demonstrates the free-area filter and the available collection area returned by the backend.

![Free collection areas](screenshots/R4_05_Free_Collection_Areas_Filter.png)

### 5.5 R5 – Residents Management

The residents module provides CRUD operations for resident records. Resident information includes names, house number, phone number, and email address.

#### Evidence 1 – Viewing residents

This screenshot demonstrates the resident records loaded from the backend.

![Residents list](screenshots/R5_01_Residents_Read_Success.png)

#### Evidence 2 – Creating a resident

This screenshot demonstrates registering a new resident.

![Resident creation](screenshots/R5_02_Resident_Create_Success.png)

#### Evidence 3 – Updating a resident

This screenshot demonstrates changing the information of an existing resident.

![Resident update](screenshots/R5_03_Resident_Update_Success.png)

#### Evidence 4 – Deleting a resident

This screenshot demonstrates deleting a resident record.

![Resident deletion](screenshots/R5_04_Resident_Delete_Success.png)

### 5.6 R6 – Resident Search

The resident search feature sends a last-name search to the backend. It also allows the user to restore the complete resident list after searching.

#### Evidence 1 – Searching by last name

This screenshot demonstrates searching for residents using a last name and displaying matching records.

![Resident search](screenshots/R6_01_Resident_Search_By_LastName.png)

#### Evidence 2 – Search with no matching results

This screenshot demonstrates the application's response when the search does not return a matching resident.

![No resident found](screenshots/R6_02_Resident_Search_No_Results.png)

#### Evidence 3 – Restoring all residents

This screenshot demonstrates returning to the complete resident list after a search.

![All residents after search](screenshots/R6_03_All_Residents_After_Search.png)

### 5.7 R7 – Collectors Management

The collectors module supports creating, updating, viewing, and deleting collector records. Collector information is displayed with relevant assignment details.

*The supplied archive contains create, update, and delete evidence. It does not contain a separate R7 read/list screenshot.*

#### Evidence 1 – Creating a collector

This screenshot demonstrates registering a new collector.

![Collector creation](screenshots/R7_02_Collector_Create_Success.png)

#### Evidence 2 – Updating a collector

This screenshot demonstrates editing an existing collector's information.

![Collector update](screenshots/R7_03_Collector_Update_Success.png)

#### Evidence 3 – Deleting a collector

This screenshot demonstrates deleting a collector record.

![Collector deletion](screenshots/R7_04_Collector_Delete_Success.png)

### 5.8 R8 – Collector Details

The collector details page displays information about a selected collector, including their collection area, assigned waste types, and residents associated with them.

#### Evidence 1 – Collector details and assigned residents

This screenshot demonstrates a collector's details and the residents linked to that collector.

![Collector details and residents](screenshots/R8_01_Collector_Details_And_Assigned_Residents.png)

#### Evidence 2 – Another collector's details

This screenshot demonstrates the details and resident list for another collector, showing that the details page loads information for the selected collector.

![Second collector details](screenshots/R8_02_Collector_Details_And_Assigned_Residents.png)

### 5.9 R9 – Collector Assignments

The collector assignment feature allows users to add a waste type to a collector and change the collection area assigned to that collector. The updated assignments are reloaded from the backend to confirm persistence.

#### Evidence 1 – Adding a waste type to a collector

This screenshot demonstrates successfully assigning an additional waste type to a collector.

![Add waste type to collector](screenshots/R9_01_Add_Waste_Type_To_Collector_Success.png)

#### Evidence 2 – Changing a collector's collection area

This screenshot demonstrates changing the collection area assigned to a collector.

![Change collector area](screenshots/R9_02_Change_Collector_Collection_Area_Success.png)

#### Evidence 3 – Confirming the area change persisted

This screenshot demonstrates that the updated collection area remains assigned after the collector details are loaded again.

![Persisted collector area](screenshots/R9_03_Collector_Area_Change_Persisted.png)

### 5.10 R10 – Collection Requests List and Status Filter

The collection requests page displays each request's date, resident, collector, location, and current status. Users can filter the list by request status: SUBMITTED, ASSIGNED, COLLECTED, or CANCELLED.

#### Evidence 1 – Viewing collection requests

This screenshot demonstrates the collection requests retrieved from the backend and displayed in a table.

![Collection requests list](screenshots/R10_01_Collection_Requests_Read_Success.png)

#### Evidence 2 – Filtering collected requests

This screenshot demonstrates filtering the list to show requests with the COLLECTED status.

![Collected requests filter](screenshots/R10_02_Collection_Requests_Filter_Collected.png)

#### Evidence 3 – Filtering cancelled requests

This screenshot demonstrates filtering the list to show requests with the CANCELLED status.

![Cancelled requests filter](screenshots/R10_03_Collection_Requests_Filter_Cancelled.png)

#### Evidence 4 – Filtering assigned requests

This screenshot demonstrates filtering the list to show requests with the ASSIGNED status.

![Assigned requests filter](screenshots/R10_04_Collection_Requests_Filter_Assigned.png)

#### Evidence 5 – Filtering submitted requests

This screenshot demonstrates filtering the list to show requests with the SUBMITTED status.

![Submitted requests filter](screenshots/R10_05_Collection_Requests_Filter_Submitted.png)

### 5.11 R11 – Creating Collection Requests

The collection request form allows a user to create a request by providing the required request information, including the date, resident, collector, and location. Backend validation prevents invalid requests, including requests with a past date and duplicate requests for the same collector and date.

#### Evidence 1 – Successfully creating a collection request

This screenshot demonstrates a collection request being created successfully.

![Create collection request](screenshots/R11_01_Collection_Request_Create_Success.png)

#### Evidence 2 – Rejecting a past request date

This screenshot demonstrates the backend validation message when a user attempts to submit a collection request with a date in the past.

![Past date rejected](screenshots/R11_02_Collection_Request_Past_Date_Rejected.png)

#### Evidence 3 – Rejecting a duplicate collector schedule

This screenshot demonstrates the backend preventing a duplicate collection request for a collector who already has a collection scheduled on that date.

![Duplicate request rejected](screenshots/R11_03_Collection_Request_Duplicate_Rejected.png)

### 5.12 R12 – Collection Request Status and Deletion

Collection requests follow controlled status transitions. A SUBMITTED request can be assigned or cancelled. An ASSIGNED request can be marked as collected or cancelled. Requests can be deleted when the backend's rules permit deletion.

#### Evidence 1 – SUBMITTED to ASSIGNED

This screenshot demonstrates successfully assigning a submitted collection request.

![Submitted to assigned](screenshots/R12_01_Submitted_To_Assigned_Success.png)

#### Evidence 2 – ASSIGNED to COLLECTED

This screenshot demonstrates successfully marking an assigned collection request as collected.

![Assigned to collected](screenshots/R12_02_Assigned_To_Collected_Success.png)

#### Evidence 3 – SUBMITTED to CANCELLED

This screenshot demonstrates cancelling a submitted collection request.

![Submitted to cancelled](screenshots/R12_03_Submitted_To_Cancelled_Success.png)

#### Evidence 4 – Deleting a collection request

This screenshot demonstrates successfully deleting a collection request when deletion is allowed.

![Delete collection request](screenshots/R12_04_Collection_Request_Delete_Success.png)

### 5.13 R13 – Recording Collected Waste

The collection request details page displays the selected request's date, resident, collector, location, and status. For a request with the COLLECTED status, the user can submit a waste record containing the material name, notes, and weight in kilograms.

#### Evidence – Waste record saved successfully

This screenshot demonstrates the waste-record form on a collected request and the success message returned after saving the record.

![Waste record saved](screenshots/R13_01_Collection_Request_Details_And_Waste_Record_Success.png)

### 5.14 R14 – Resident Waste Record History

The resident waste-record history page retrieves waste records associated with a resident's house number. The table displays the recorded date, material name, notes, and weight in kilograms.

#### Evidence – Resident waste record history

This screenshot demonstrates the waste-record history returned for a resident.

![Resident waste record history](screenshots/R14_01_Resident_Waste_Record_History_Success.png)

### 5.15 B1 – Dashboard Statistics

The dashboard provides a summary of the system using information retrieved from backend services. It displays the total number of residents, total collectors, free collection areas, and collection request counts grouped by status.

#### Evidence – Dashboard statistics

This screenshot demonstrates the dashboard and its statistics, including resident and collector totals, available collection areas, and request-status counts.

![Dashboard statistics](screenshots/B1_01_Dashboard_Statistics_Success.png)

### 5.16 B2 – Collection Request Date Range Filter

The date range filter allows users to select a start date and end date to retrieve collection requests within that period. The Show All action clears the date filter and restores the complete list.

#### Evidence 1 – Filtering requests by date range

This screenshot demonstrates the collection requests returned for the selected date range.

![Date range filter](screenshots/B2_01_Collection_Requests_Date_Range_Filter.png)

#### Evidence 2 – Showing all collection requests

This screenshot demonstrates the complete collection request list after selecting Show All and clearing the date fields.

![Show all requests](screenshots/B2_02_Collection_Requests_Show_All.png)

## 6. Frontend Project Structure

The main frontend source code is organized into API configuration, reusable components, page components, and entity service files.

```text
src/
├── api/
│   └── api.js
├── components/
│   └── Layout.jsx
├── pages/
│   ├── HomePage.jsx
│   ├── WasteTypesPage.jsx
│   ├── CollectionAreasPage.jsx
│   ├── ResidentsPage.jsx
│   ├── CollectorsPage.jsx
│   ├── CollectorDetailsPage.jsx
│   ├── CollectionRequestPage.jsx
│   ├── CollectionRequestFormPage.jsx
│   ├── CollectionRequestDetailPage.jsx
│   └── ResidentWasteRecordsPage.jsx
└── services/
    ├── wasteTypeService.js
    ├── collectionAreaService.js
    ├── residentService.js
    ├── collectorService.js
    ├── collectionRequestService.js
    └── wasteRecordService.js
```

## 7. How to Run the Application

The frontend and backend must both be running, and the PostgreSQL database must be configured and available.

### 7.1 Frontend setup

Prerequisites: Node.js and npm.

Clone the frontend repository:

```bash
git clone https://github.com/mkd-kevin/eco-track-frontend.git
cd eco-track-frontend
npm install
npm run dev
```

Open the local Vite address shown in the terminal. It is normally:

```text
http://localhost:5173
```

### 7.2 Backend setup

Clone the backend repository:

```bash
git clone https://github.com/mkd-kevin/eco-track-backend.git
```

Configure PostgreSQL connection settings and the required database environment variables in the local environment. Do not commit database passwords, API keys, or other secrets to GitHub.

From the backend project directory, start Spring Boot with:

```powershell
.\mvnw.cmd spring-boot:run
```

The backend normally runs at:

```text
http://localhost:8080
```

### 7.3 Running both applications

1. Start PostgreSQL.
2. Start the Spring Boot backend.
3. Start the React frontend using `npm run dev`.
4. Open the Vite URL in a browser.

## 8. Testing Summary

The supplied evidence archive contains 38 screenshots documenting the application's feature demonstrations and test results. The evidence includes CRUD operations, resident search, collector details and assignments, collection-request filtering and validation, status transitions, waste-record creation and history, dashboard statistics, and date-range filtering.

The evidence archive supplied for this README does not include separate screenshots for R1 and R2 or an R7 collector-list view. Those items are therefore described through their implementation structure rather than represented by an unprovided screenshot.

## 9. Repositories

**Frontend repository:**  
https://github.com/mkd-kevin/eco-track-frontend

**Backend repository:**  
https://github.com/mkd-kevin/eco-track-backend

## 10. Conclusion

EcoTrack demonstrates the development of a full-stack waste management application. The React frontend provides the user interface and communicates with the Spring Boot backend through REST APIs. The backend applies validation and business rules and stores application data in PostgreSQL.

The implemented features cover the management of residents, collectors, waste types, collection areas, collection requests, and waste records. The dashboard and filtering features provide additional ways to review system information. The screenshots in this report document the available implementation evidence for the requirements and bonus features.
