<template>
  <div class="demo-view">
    <h2>Typography</h2>
    <p>Text- und Überschriften-Stile:</p>

    <div class="demo-section">
      <h3>Überschriften</h3>
      <h1>Heading 1</h1>
      <h2>Heading 2</h2>
      <h3>Heading 3</h3>
      <h4>Heading 4</h4>
      <h5>Heading 5</h5>
      <h6>Heading 6</h6>
    </div>

    <div class="demo-section">
      <h3>Text-Stile</h3>
      <p>Dies ist ein normaler Absatz. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      <p class="lead">Dies ist ein Lead-Absatz mit etwas mehr Gewicht.</p>
      <p class="small">Dies ist ein kleiner Text.</p>
      <p class="text-muted">Dies ist ein abgedämpfter Text.</p>
    </div>

    <div class="demo-section">
      <h3>Text-Ausrichtung</h3>
      <p class="text-left">Linksbündig</p>
      <p class="text-center">Zentriert</p>
      <p class="text-right">Rechtsbündig</p>
    </div>

    <div class="demo-section">
      <h3>Text-Transformation</h3>
      <p class="text-uppercase">Großbuchstaben</p>
      <p class="text-lowercase">Kleinbuchstaben</p>
      <p class="text-capitalize">Erster Buchstabe groß</p>
    </div>

    <div class="demo-section">
      <h3>Schriftgewicht</h3>
      <p class="font-light">Leicht</p>
      <p class="font-normal">Normal</p>
      <p class="font-semibold">Halbfett</p>
      <p class="font-bold">Fett</p>
    </div>
  </div>
</template>

<style scoped>
.demo-view {
  padding: 1rem;
}

.demo-section {
  margin-bottom: 2rem;
}

.lead {
  font-size: 1.25rem;
  font-weight: 300;
}

.small {
  font-size: 0.875rem;
}

.text-muted {
  color: #6c757d;
}

.text-left {
  text-align: left;
}

.text-center {
  text-align: center;
}

.text-right {
  text-align: right;
}

.text-uppercase {
  text-transform: uppercase;
}

.text-lowercase {
  text-transform: lowercase;
}

.text-capitalize {
  text-transform: capitalize;
}

.font-light {
  font-weight: 300;
}

.font-normal {
  font-weight: 400;
}

.font-semibold {
  font-weight: 600;
}

.font-bold {
  font-weight: 700;
}
</style>