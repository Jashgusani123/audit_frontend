# Mini Audit Trail Generator (Frontend)

The Mini Audit Trail Generator is a simple web application that tracks changes made to text.
Whenever a user updates the content and clicks Save Version, the system creates an audit entry showing:

Added words

Removed words

Timestamp

Old and new word count

This provides a clear version history similar to basic version control.
The frontend is built using React, and it communicates with a Node.js + Express backend, where all version data is stored in a JSON file.