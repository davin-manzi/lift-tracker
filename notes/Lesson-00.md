# Lesson 0 

# git settings
git config --global user.name or git config --global user.email
- git config : changes Git's settings
- --global : applies setting to every project on this computer ( so that it is only done one)
- user.name : change of username
- user.email : change of email

# md files 
- .md : means Markdown (Text format) -> github turns it into a nice page
- (#) : makes the line into a big heading 
- plain text: just regular paragraphs

# Saving to Git
git add README.md (or other variables) 
- puts the file in the staging area (e.g Packing a box before seal)

git commit -m "Add README" (or other variables) : Broken down in two.
- git commit : seals the box.  saves the staged changes as a permanent screenshot in project history
- -m "Add README" : Commint message, a short note about what changed 

# Upload to Git
- git push : push sends any commits Github doesn't have yet up to Github. ( Git calls it the remote, meaning the copy that lives online) Opposite of (git pull) which pulls from Github instead of pushing it there.