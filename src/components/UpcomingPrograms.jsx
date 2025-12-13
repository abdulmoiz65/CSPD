function UpcomingPrograms() {
  const upcomingprograms = [
    {
      title: "LEGISLATIVE TAX STRUCTURE OF PAKISTAN",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      modalId: "taxModal",
      date: "2024-07-15",
      venue: "Online",
    },
  ];

  return (
    <div className="container">
      <section id="upcoming" className="mb-5 fade-in">
        <h2 className="section-title mb-4 text-center text-uppercase ">Upcoming Programs</h2>
        <div className="row g-4">
          {upcomingprograms.map((program, index) => (
            <div className="col-lg-4 col-md-6">
              <div className="card h-100 shadow-sm">
                <img
                  src="{program.image}"
                  className="card-img-top"
                  alt="{program.title}"
                />
                <div className="card-body">
                  <h5 className="card-title mt-2">{program.title}</h5>
                     <p className="text-muted mb-1">
                    <i className="bi bi-calendar me-2"></i>
                    {program.date}
                  </p>
                  <p className="text-muted mb-2">
                    <i className="bi bi-geo-alt me-2"></i>
                    {program.venue}
                  </p>
                  <button
                    className="btn btn-primary btn-sm"
                    data-bs-toggle="modal"
                    data-bs-target="#{program.modalId}"
                  >
                    Read More
                  </button>
                  
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
export default UpcomingPrograms;
