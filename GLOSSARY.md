# SaaS

A SaaS platform where Users authenticate from a web frontend or a mobile application, and follow interactive Prophet Stories on the mobile application.

## Language

**User**:
A person with an account on the platform, holding a Role.
_Avoid_: Account, member

**Web Client**:
The browser frontend, which keeps a User logged in through a Session.
_Avoid_: Frontend app, website

**Mobile Client**:
The Expo application, which keeps a User logged in by presenting an Access Token on each request.
_Avoid_: Mobile app, native app

**Session**:
The server-side login state of a User on the Web Client.
_Avoid_: Cookie, login

**Access Token**:
The short-lived credential issued to a Mobile Client at login to prove which User is calling and with which Role. When it expires, the User logs in again.
_Avoid_: JWT, bearer, auth token

**Password Reset**:
The flow where a User who cannot log in asks for an email link and sets a new password on the Web Client. The Mobile Client only requests the email.
_Avoid_: Forgot password flow

**Prophet Story**:
The interactive retelling of one prophet's life, written in a single language and divided into ordered Episodes.
_Avoid_: Story, tale, course, lesson (a Lesson is a Step)

**Episode**:
One chapter of a Prophet Story, opened by a Hook and made of ordered Steps.
_Avoid_: Chapter, part

**Hook**:
The single sentence that sets the scene before an Episode begins.
_Avoid_: Intro, teaser

**Step**:
One screen of an Episode that the User goes through in order. A Step is a Narration, an Interaction or a Lesson.
_Avoid_: Card, screen, slide

**Narration**:
A Step that tells a short passage of the Prophet Story.
_Avoid_: Text, paragraph

**Interaction**:
A Step that asks the User a question about the Prophet Story and then gives an explanation. Its Mechanism determines what kind of answer is expected.
_Avoid_: Quiz, question, exercise

**Mechanism**:
The kind of thinking an Interaction asks for: anticipation (guess what happens next), motivation (why a character acts), contrast (compare two attitudes or moments) or chronology (put events back in order).
_Avoid_: Interaction type, question type

**Lesson**:
A Step that states the moral the User should take away from an Episode.
_Avoid_: Moral, takeaway, conclusion
