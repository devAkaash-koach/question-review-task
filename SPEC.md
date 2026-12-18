# Question review: requirements

## 1. Background

AI writes training questions for coaching conversations. Before learners see them, an admin reviews the questions and fixes any that are unclear. This screen is where they do that.

## 2. Search

2.1 The admin can search the questions by their text.

2.2 Search ignores upper and lower case.

2.3 Results update as the admin types.

2.4 The results on screen always match what is in the search box.

## 3. Editing a question

3.1 Each question has an **Edit** button that opens its text in a text box. Only one question can be edited at a time.

3.2 **Save** sends the new text to the server. **Cancel** closes the text box and discards the changes.

3.3 The text is required and can be up to 200 characters.

3.4 If the server rejects the text, show its message beside the text box.

3.5 After a successful save, the text box closes and the list shows the saved text.

## 4. Messages

| When | Message |
|---|---|
| The text is empty | Enter the question text. |
| The text is too long | Use 150 characters or fewer. |
| The server rejects the text | The server's own message |

All error messages appear in a banner at the top of the page, so admins never miss them.

## 5. Notes from the design review

- Admins often make several small changes to one question. Keep the text box open after saving, so they can carry on.
- Never throw away an admin's changes without asking them first.
- Keep the layout simple. Admins use this screen on laptops.
