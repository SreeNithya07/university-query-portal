UNIVERSITY LMS + QUERY MANAGEMENT PROTOTYPE

Requirements: Node.js installed (LTS recommended), VS Code recommended.

Run the project:
1. Extract the ZIP file.
2. Open the university_portal_node_prototype folder in VS Code.
3. Open Terminal > New Terminal.
4. Run: npm install
5. Run: npm start
6. Open http://localhost:3000 in Chrome.

Test the workflow:
1. In Student mode, open Raise a Query.
2. Select Financial and choose an issue such as Payment done but receipt not generated.
3. Fill the description and submit. A ticket ID is generated.
4. Open My Queries to view the ticket.
5. Click Switch to Management.
6. Select Finance & Accounts from the department list or Department Inbox.
7. Change status, write a response and click Save update.
8. Switch back to Student and open My Queries. The status and department response will be visible.

Departments: Finance & Accounts; Examination Cell; Academic Affairs; Hostel Administration; Transport Department; IT Support; Library; Admissions & Records; Student Welfare & Counselling; Facilities & Maintenance; Placement & Career Services.

Data storage: data/queries.csv is created automatically by the Node.js server. This is a local demo database, not suitable for production or simultaneous multi-user deployment.

Prototype limitations: no separate authentication; switch mode is a demo control. File picker is visual only and does not upload files. Sample student identity is hard-coded. No real email or university department integration.
