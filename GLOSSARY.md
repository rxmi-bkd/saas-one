# SaaS

A SaaS platform where Users authenticate from a web frontend or a mobile application, and follow interactive Prophet Stories on the mobile application.

## Language

**User**:
A person with an account on the platform, holding a Role.
_Avoid_: Account, member

**Admin**:
A User whose Role lets them manage the platform. Only Admins are meant to sign in on the Web Client.
_Avoid_: Administrator, superuser

**Web Client**:
The browser frontend, which keeps a User signed in through a Session.
_Avoid_: Frontend app, website

**Landing Page**:
The public page of the Web Client that presents the platform and invites visitors to download the Mobile Client.
_Avoid_: Home page

**Mobile Client**:
The Expo application, which keeps a User signed in by presenting an Access Token on each request.
_Avoid_: Mobile app, native app

**Session**:
The server-side sign-in state of a User on the Web Client.
_Avoid_: Cookie

**Sign In**:
The act of a User presenting an email and password to be recognised by the platform. On the Mobile Client it returns an Access Token; on the Web Client it starts a Session. Signing up creates the account, signing out ends the Session or discards the Access Token.
_Avoid_: Log in, login, authenticate, connect

**Access Token**:
The short-lived credential issued to a Mobile Client at Sign In to prove which User is calling and with which Role. When it expires, the User signs in again.
_Avoid_: JWT, bearer, auth token

**Password Reset**:
The flow where a User who cannot sign in asks for an email link and sets a new password on the Web Client. The Mobile Client only requests the email.
_Avoid_: Forgot password flow

**Account Deletion**:
The act of a User permanently erasing themselves from the platform, confirmed with their password.
_Avoid_: Deactivation, unsubscribe, account closure

**Terms of Service**:
The rules a User agrees to by creating an account. "Conditions d'utilisation" in French.
_Avoid_: Terms and Conditions, Terms of Use, CGU

**Privacy Policy**:
The document that informs people which personal data the platform uses, why, and what rights they have. It is read, never accepted. "Politique de confidentialité" in French.
_Avoid_: Privacy notice, data policy

**Topic**:
A theme of the history of Islam a User can learn about, such as Al-Andalus.
_Avoid_: Subject, category

**Interest**:
A Topic the User picked during onboarding as one they want to learn about.
_Avoid_: Preference

**Gender**:
Whether the User is a man or a woman, picked during onboarding so the app addresses them the right way.
_Avoid_: Sex

**Age Range**:
The bracket of years the User's age falls into, picked during onboarding so the app can tailor what it offers them. The app never asks for an exact age.
_Avoid_: Age, age group, bracket

**Knowledge Level**:
How well the User says they already know the history of Islam, picked during onboarding: Beginner, Intermediate or Advanced.
_Avoid_: Level, skill, expertise

**Daily Goal**:
The number of minutes a day the User wants to spend learning, picked during onboarding: 5, 10, 15 or 20. The User can change it any time.
_Avoid_: Target, objective, streak

**Reminder**:
The moment of the day the User wants a daily notification to come back and learn, picked during onboarding: morning, lunchtime or evening. The User can also choose to get none.
_Avoid_: Notification, alarm, schedule

**Prophet Story**:
The interactive retelling of one prophet's life, divided into ordered Episodes. It exists in every language of the app and stays the same Prophet Story in each: only the words change, never the Episodes, their Steps or the right answers, so a User who changes language keeps their progress.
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

**Life**:
One of the up to five a User holds, lost with each wrong answer to an Interaction and with each Episode finished. One Life comes back every 5 hours. No Episode starts without a Life. Losing the last one to a wrong answer ends the Episode, whose progress is lost; losing it by finishing the Episode does not.
_Avoid_: Heart, energy

**Streak**:
The number of days in a row on which the User finished at least one Episode. A full day missed brings it back to 0. Reaching the Daily Goal is not required.
_Avoid_: Series, chain
