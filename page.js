const filters = []
//---------------Page Rendering---------------//
const data = fetch('data.json').then(joblist => joblist.json());
data.then(jobs => {
    jobs.map(
        job => {
            document.body.innerHTML += `
            <div id="${job.id}" name="job" class="${tags()}item-bg-color item ${job.featured == true ? `featured-border-color` : ""} ">
                <div class="overview">
                    <img class="photo" src=${job.logo}>
                    <div class="boxJOB">
                        <div class="boxCNF">
                            <h1 class="company fontgreen">${job.company}</h1>
                            ${job.new == true ? `<h2 class="new new-bg-color fontwhite">New!</h2>` : ""}
                            ${job.featured == true ? `<h2 class="featured featured-bg-color fontwhite">Featured</h2>`: ""}
                        </div>
                        <div class="position">
                            ${job.position}
                        </div>
                        <ul class="info">
                            <li class="postedAt">${job.postedAt}</li>
                            <li class="contract">${job.contract}</li>
                            <li class="location">${job.location}</li>
                        </ul>
                    </div>
                </div>
                <hr class="breakline">
                <div class="gridSKILLS">
                    <div class="filter">
                        <button name="${job.role}" class="tag fontgreen body-bg-color">${job.role}</button>
                    </div>
                    <div class="filter">
                        <button name="${job.level}" class="tag fontgreen body-bg-color">${job.level}</button>
                    </div>
                    ${tools()}
                    ${languages()}
                    
                </div>
            </div>`;
        //Render Functions
            function tools() {
                if (job.tools.length > 0) {
                    jobTools = job.tools;
                    return jobTools.map(tool => 
                        tool = `<div class="filter">
                            <button name="${tool}"class="tag fontgreen body-bg-color">${tool}</button>
                        </div>`
                    ).join("");
                    return jobTool
                } else {return ""}
            };
            function languages() {
                if (job.languages.length > 0) {
                    jobLangs = job.languages;
                    return jobLangs.map(language => language =
                        `<div class="filter">
                            <button name="${language}" class="tag fontgreen body-bg-color">${language}</button>
                        </div>`
                    ).join("");
                } else {return ""}
            };
            function tags() {
                jobTags = `${job.role} ${job.level} ${job.tools.join(" ")} ${job.languages.join(" ")} `
                return jobTags
            };
        }
    ); 
    const filtersButtons = document.querySelectorAll('.filter');
    filtersButtons.forEach(filter => {
        filter.querySelector('button').addEventListener('click', function(tagging){
            if (!filters.includes(`${filter.querySelector('button').innerHTML}`)) {
                filters.splice(filters.length, 0, `${filter.querySelector('button').innerHTML}`);
                filterBarRender();
                filterApply();
            } else { return ""}
        })
    });
});
function filterBarRender() {
    if (filters.length > 0) {
        document.querySelector('.filterBar').style.display = 'flex';
        document.querySelector('.filters').innerHTML = "";
        filters.forEach(filter => {
            document.querySelector('.filters').innerHTML += `
            <div class="removeButtons">
                <div name="${filter}" class="tag fontgreen body-bg-color">
                    ${filter}
                </div>
                <button class="remove new-bg-color">
                    <img src="images/icon-remove.svg">
                </button>
            </div>
        `;
        document.querySelectorAll('.remove').forEach(remove => remove.addEventListener('click', function(){
            remove.parentElement.innerText;
            console.log(remove.parentElement.innerText);
            filters.splice(filters.indexOf(remove.parentElement.innerText), 1);
            console.log(filters);
            filterApply();
            filterBarRender();
        }))
        });
    } else {document.querySelector('.filterBar').style.display = 'none'}
}
function filterApply() {
    document.getElementsByName('job').forEach(job => {
        const filterApply = filters.every(filter => job.classList.contains(filter))
        filterApply ? job.style.display = 'flex' : job.style.display = 'none'
    })
}
function clearFilters() {
    document.getElementsByName('job').forEach(job => {
        job.style.display = 'flex'
    });
    filters.length = 0;
    filterBarRender()
}