<template>
  <main class="page shell">
    <section class="hero">
      <p class="eyebrow">FOR DESIGNERS</p>
      <h1>포트폴리오를 전시하는 단계에서,<br />실제 협업을 만드는 단계로.</h1>
      <p class="lead">
        Portfolio×Brief는 작품을 보여주는 공간을 넘어, 기업과의 실무형 대화로 연결되도록 설계되었습니다.
        당신의 디자인 언어를 유지하면서도, 협업 요청을 명확히 받고 조율할 수 있습니다.
      </p>
      <div class="hero__cta">
        <RouterLink to="/signup?role=designer" class="btn btn--accent">디자이너 계정 시작하기</RouterLink>
        <RouterLink to="/discover" class="btn">현재 포트폴리오 보기</RouterLink>
      </div>
    </section>

    <section class="section">
      <header class="section__head">
        <h2>디자이너에게 맞춘 장점</h2>
        <p>작품의 맥락이 전달되고, 실무 요청이 명확하게 들어오도록 정보 구조를 설계했습니다.</p>
      </header>
      <div class="grid grid--three">
        <article class="card">
          <h3>작품 중심 노출</h3>
          <p>상품형 정보가 아닌 컨셉/소재/실루엣 중심으로 작업의 의도를 보여줄 수 있습니다.</p>
        </article>
        <article class="card">
          <h3>요청 품질 향상</h3>
          <p>기업이 브리프 템플릿으로 문의하기 때문에, 모호한 요청보다 실행 가능한 협업 요청을 받게 됩니다.</p>
        </article>
        <article class="card">
          <h3>협업 범위 제어</h3>
          <p>협업 가능 상태, 선호 유형, 리드타임을 직접 설정해 본인의 작업 페이스를 유지할 수 있습니다.</p>
        </article>
      </div>
    </section>

    <section class="section">
      <header class="section__head">
        <h2>추천 운영 방식</h2>
        <p>프로필과 업로드 전략을 조금만 다듬어도 좋은 브리프를 받을 확률이 크게 높아집니다.</p>
      </header>
      <ol class="flow">
        <li>
          <strong>1. 프로필 명확화</strong>
          <p>학교/바이오/협업 가능 여부를 간결하게 정리해 첫 인상을 명확히 만듭니다.</p>
        </li>
        <li>
          <strong>2. 작품 구조화 업로드</strong>
          <p>이미지와 함께 컨셉, 소재, 제작 포인트를 작성해 기업이 판단할 근거를 제공합니다.</p>
        </li>
        <li>
          <strong>3. 브리프 검토</strong>
          <p>산출물 유형, 일정, 레퍼런스를 기준으로 프로젝트 적합도를 빠르게 판단합니다.</p>
        </li>
        <li>
          <strong>4. 메시지 조율</strong>
          <p>범위와 우선순위를 조율해 무리 없는 일정으로 실제 협업을 확정합니다.</p>
        </li>
      </ol>
    </section>

    <section class="section split">
      <article class="panel">
        <h3>기업이 자주 찾는 작업</h3>
        <ul>
          <li>브랜드 룩북/캠페인 스타일 디자인</li>
          <li>기업 유니폼 컨셉 및 상세 디벨롭</li>
          <li>캡슐 컬렉션 스케치/샘플 제안</li>
          <li>시즌성 키 아이템 기획</li>
        </ul>
      </article>
      <article class="panel">
        <h3>좋은 포트폴리오 팁</h3>
        <ul>
          <li>작업 의도와 문제 해결 포인트를 함께 작성</li>
          <li>단일 컷보다 시리즈 업로드로 완성도 표현</li>
          <li>선호 협업 유형과 리드타임을 명시</li>
          <li>공개/비공개 상태를 프로젝트 목적에 맞게 운영</li>
          <li>응답 템플릿을 준비해 메시지 대응 속도 확보</li>
        </ul>
      </article>
    </section>

    <section class="final-cta">
      <h2>좋은 작품은 보여주는 것에서 끝나지 않습니다.<br />좋은 협업으로 이어질 때 더 강해집니다.</h2>
      <p>지금 프로필을 만들고 첫 브리프를 받아보세요.</p>
      <RouterLink to="/signup?role=designer" class="btn btn--accent">지금 디자이너 계정 만들기</RouterLink>
    </section>
  </main>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<style scoped>
.shell {
  width: min(100% - 36px, 1080px);
  margin: 34px auto 44px;
}

.page {
  display: grid;
  gap: 28px;
}

h1,
h2,
h3,
p,
ul,
ol {
  margin: 0;
}

.hero,
.section,
.final-cta {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  padding: 28px;
}

.hero {
  background: radial-gradient(circle at top right, color-mix(in srgb, var(--color-accent) 14%, white), var(--color-surface) 42%);
  display: grid;
  gap: 16px;
}

.eyebrow {
  font-size: 12px;
  letter-spacing: 0.12em;
  font-weight: 700;
  color: var(--color-accent);
}

h1 {
  font-size: clamp(32px, 5.2vw, 58px);
  line-height: 1.08;
  letter-spacing: -0.02em;
}

.lead {
  color: var(--color-text-muted);
  font-size: 17px;
  line-height: 1.9;
  max-width: 860px;
}

.hero__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 4px;
}

.section {
  display: grid;
  gap: 16px;
}

.section__head {
  display: grid;
  gap: 8px;
}

.section__head p {
  color: var(--color-text-muted);
  font-size: 15px;
  line-height: 1.8;
}

.grid {
  display: grid;
  gap: 12px;
}

.grid--three {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.card,
.panel,
.flow li {
  border: 1px solid color-mix(in srgb, var(--color-border) 88%, white);
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--color-surface-soft) 38%, white);
  padding: 16px;
}

.card h3,
.panel h3 {
  margin-bottom: 8px;
}

.card p,
.flow p,
.panel li,
.final-cta p {
  color: var(--color-text-muted);
  line-height: 1.85;
  font-size: 15px;
}

.flow {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 10px;
}

.flow li {
  display: grid;
  gap: 6px;
}

.flow strong {
  font-size: 15px;
}

.split {
  grid-template-columns: 1fr 1fr;
}

ul {
  padding-left: 20px;
  display: grid;
  gap: 8px;
}

.final-cta {
  text-align: center;
  display: grid;
  gap: 10px;
  justify-items: center;
  padding-top: 34px;
  padding-bottom: 34px;
}

.final-cta h2 {
  line-height: 1.35;
}

.btn {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  padding: 11px 16px;
}

.btn--accent {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-contrast);
}

@media (max-width: 980px) {
  .grid--three,
  .split {
    grid-template-columns: 1fr;
  }

  .hero,
  .section,
  .final-cta {
    padding: 20px;
  }
}
</style>
