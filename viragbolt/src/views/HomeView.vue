<template>
  <section class="hero-section">
    <div class="container">
      <div class="row align-items-center min-vh-75">
        <div class="col-lg-7">
          <span class="eyebrow">Friss virágok • Kedves szolgáltatás</span>
          <h1 class="display-3 fw-bold mt-3 mb-4">Szép napot kívánunk!</h1>
          <p class="lead text-secondary mb-4">
            Válasszon friss vágott virágaink és gondozott cserepes növényeink
            közül. Minden termékünket szeretettel válogatjuk, hogy otthona
            vagy ajándéka még szebbé váljon.
          </p>
          <RouterLink class="btn btn-success btn-lg px-4" to="/flowers">
            Virágok megtekintése
            <i class="bi bi-arrow-right ms-2"></i>
          </RouterLink>
        </div>
        <div class="col-lg-5 d-none d-lg-block text-center">
          <i class="bi bi-flower2 hero-flower"></i>
        </div>
      </div>
    </div>
  </section>
</template>
