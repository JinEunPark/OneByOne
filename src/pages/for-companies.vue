<template>
  <main class="page shell">
    <section class="hero">
      <p class="eyebrow">FOR COMPANIES</p>
      <h1>디자인 외주가 아니라,<br />협업 파트너를 찾는 방식으로.</h1>
      <p class="lead">
        Portfolio×Brief는 대학 패션 디자이너의 실제 작업 방식을 확인하고,
        프로젝트 맥락에 맞는 브리프를 전달해 빠르게 협업을 시작할 수 있도록 설계된 플랫폼입니다.
        단순 매칭이 아니라, 결과물을 함께 만드는 커뮤니케이션을 중심에 둡니다.
      </p>
      <div class="hero__cta">
        <RouterLink to="/signup?role=company" class="btn btn--accent">회사 계정 시작하기</RouterLink>
        <RouterLink to="/discover" class="btn">디자이너 포트폴리오 보기</RouterLink>
      </div>
    </section>

    <section class="section">
      <header class="section__head">
        <h2>왜 회사에 유리한가요?</h2>
        <p>실무에서 바로 쓰일 수 있는 정보 중심으로 탐색과 커뮤니케이션 시간을 줄입니다.</p>
      </header>
      <div class="grid grid--three">
        <article class="card">
          <h3>정교한 탐색</h3>
          <p>카테고리, 스타일, 협업 가능 상태로 포트폴리오를 필터링해 현재 프로젝트에 맞는 후보를 빠르게 찾을 수 있습니다.</p>
        </article>
        <article class="card">
          <h3>브리프 중심 대화</h3>
          <p>일정, 산출물, 레퍼런스를 포함한 구조화된 브리프로 시작해 처음부터 논점을 맞춘 대화를 할 수 있습니다.</p>
        </article>
        <article class="card">
          <h3>실행 가능한 협업</h3>
          <p>디자이너의 선호 작업 유형, 리드타임, 공개 포트폴리오를 함께 확인해 현실적인 진행 가능성을 미리 검토할 수 있습니다.</p>
        </article>
      </div>
    </section>

    <section class="section">
      <header class="section__head">
        <h2>추천 진행 흐름</h2>
        <p>내부 의사결정과 외부 커뮤니케이션 모두를 고려한 4단계 협업 플로우입니다.</p>
      </header>
      <ol class="flow">
        <li>
          <strong>1. Scope 정리</strong>
          <p>프로젝트 목적, 대상 고객, 산출물 범위를 내부에서 먼저 합의합니다.</p>
        </li>
        <li>
          <strong>2. 포트폴리오 탐색</strong>
          <p>Discover에서 톤앤매너가 맞는 디자이너를 2~3명으로 좁혀 비교합니다.</p>
        </li>
        <li>
          <strong>3. 브리프 전달</strong>
          <p>레퍼런스 링크, 일정, 기대 결과물을 포함한 브리프를 전송합니다.</p>
        </li>
        <li>
          <strong>4. 메시지 조율</strong>
          <p>질의응답과 범위 조정을 통해 실제 협업 일정과 산출물을 확정합니다.</p>
        </li>
      </ol>
    </section>

    <section class="section split">
      <article class="panel">
        <h3>이런 프로젝트에 특히 적합합니다</h3>
        <ul>
          <li>브랜드 룩북/캠페인용 의상 기획</li>
          <li>기업 유니폼 신규 제작 또는 리뉴얼</li>
          <li>콜라보 캡슐 컬렉션 샘플 제작</li>
          <li>행사/팝업용 한정 디자인 개발</li>
        </ul>
      </article>
      <article class="panel">
        <h3>브리프 작성 체크리스트</h3>
        <ul>
          <li>프로젝트 목표와 사용 맥락</li>
          <li>필수 산출물(예: Lookbook, Uniform)</li>
          <li>희망 일정/마감일 또는 미정 여부</li>
          <li>레퍼런스 링크와 브랜드 무드</li>
          <li>의사결정 담당자 및 커뮤니케이션 방식</li>
        </ul>
      </article>
    </section>

    <section class="final-cta">
      <h2>디자이너에게 먼저 설명하는 것이 아니라,<br />처음부터 같은 언어로 시작하세요.</h2>
      <p>브리프 기반으로 시작하면 협업 속도와 결과물 품질이 함께 올라갑니다.</p>
      <RouterLink to="/signup?role=company" class="btn btn--accent">지금 회사 계정 만들기</RouterLink>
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
