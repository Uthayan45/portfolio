export const achievementData = {
    bio : "Putting quantified achievements on a resume is great, but I just don’t work with hard numbers. I have no data to support the quality of my work. If you have lots of relevant experience, the heading statement of your resume will be a summary.",
    achievements : [
        {
            id : 1,
            title : 'Certified System Administrator (CSA)',
            details : 'Validates skills in managing and maintaining IT systems or platforms like ServiceNow. CSA professionals handle configurations, user roles, workflows, and ensure system performance and security. Ideal for IT admins and support roles.',
            date : 'JULY 05, 2025',
            field : 'Automation',
            // Use image from public folder (ser.png)
            image : process.env.PUBLIC_URL + '/ser.png'
        },
        {
            id : 2,
            title : 'Zoho creator',
            details : 'A low-code platform to build custom business apps, automate workflows, and integrate services with minimal coding.',
            date : 'AUG 29, 2024',
            field : 'Automation',
            // Use image from public folder (zoho.jpg)
            image : process.env.PUBLIC_URL + '/zoho.jpg'
        },
        {
            id : 3,
            title : ' Web Development',
            details : 'Web development is the process of creating websites or web applications. It includes front-end (UI/UX), back-end (server, database), and full-stack development using technologies like HTML, CSS, JavaScript, and frameworks.',
            date : 'SEP 19, 2024',
            field : 'Automation',
            // Use image from public folder (web.png)
            image : process.env.PUBLIC_URL + '/web.png'
        }

    ]
}


// Do not remove any fields.
// Leave it blank instead as shown below.

/*

export const achievementData = {
    bio : "",
    achievements : []
}

*/