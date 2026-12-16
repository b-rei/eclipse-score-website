+++
title = "Articles & News"
description = "Project releases, community stories, and perspectives from across Eclipse S-CORE."
type = "editorial"
layout = "single"
active_nav = "news"
news_section = "articles"
editorial_heading = "Articles & News"
editorial_description = "Project releases, community stories, and perspectives from across Eclipse S-CORE."
extra_styles = ["css/editorial.css"]

[[articles.items]]
date = "December 15, 2026"
title = "Eclipse S-CORE 1.0 is here"
image = "images/news/teaser_v1_0.svg"
image_alt = "S-CORE 1.0 milestone highlights: the exida safety audit, new crypto and diagnostics modules, and unified quality and SBOM processes."
summary = "S-CORE 1.0 brings new platform capabilities, a stronger quality baseline and an external assessment of the project's safety-oriented development processes."
action_label = "Read the 1.0 release notes"
action_url = "https://eclipse-score.github.io/reference_integration/v1.0.0/releases/release_note_score_v1_0.html"
external = true
body = """
The Eclipse Safe Open Vehicle Core (S-CORE) community announces the 1.0.0 release of the reference integration. This milestone advances the platform toward a qualifiable software baseline while continuing to follow the project's **Open by Choice. Safe by Design.** philosophy.

### External exida process assessment

An independent exida audit assessed the S-CORE development processes and toolchains against ISO 26262:2018. The final v1.0 release notes describe its interim report as identifying findings requiring attention, but no direct conflict with ISO 26262 objectives in the processes audited. The report states those processes enable the development of safety-related software in the planned environment. The related [process-description v2.3.0 release note](https://github.com/eclipse-score/process_description/blob/v2.3.1/process/release_notes/release_note_v_2_3_0.rst) records eight open actions, seven recommendations and one audit activity not yet started, including a major finding concerning confidence in software tools. This is a process assessment, not product safety certification; the v1.0 release does not provide completed safety argumentation or a performed safety assessment.

### New capabilities in 1.0.0

- **Crypto 0.1.0** provides cryptographic services, key handling and a post-quantum cryptography provider. Reference integration examples include a crypto hashing demo and the Drive Replay showcase.
- **Diagnostics 0.6.0** builds on Eclipse OpenSOVD. The SOVD gateway exposes platform and application diagnostics, while the classic diagnostic adapter connects UDS-based ECUs to the modern diagnostic stack.
- **Unified build and analysis rules** apply shared warning, Clang-Tidy, Clippy and Miri settings across C++ and Rust modules, with static-analysis findings included in verification reports.
- **SBOM delivery** adds product-level software bills of materials as release artefacts, covering modules that are integrated in the platform.
- **Expanded integration scope** validates the platform across Linux on x86_64 and AArch64, Red Hat AutoSD and Elektrobit corbos Linux. QNX 8.0 targets are supported through the corresponding build and run instructions and require licensed toolchain access.

The release also updates module and infrastructure baselines, separates platform and showcase archives, and strengthens platform integration and crash-recovery testing.

### Upgrade with the release notes

Version 1.0.0 includes API changes and migration steps, including updated target names, configuration schemas and stakeholder requirement IDs. Engineering teams should review the [complete 1.0 release notes](https://eclipse-score.github.io/reference_integration/v1.0.0/releases/release_note_score_v1_0.html) before upgrading from 0.10.
"""

[[articles.items]]
date = "November 20, 2026"
title = "A new website and visual identity for Eclipse S-CORE"
image = "images/icons/Eclipse-S-CORE-colour-horizontal.png"
image_alt = "The new Eclipse S-CORE logo in blue."
image_style = "logo"
summary = "The relaunched Eclipse S-CORE website makes project information easier to find and introduces a shared visual identity for the maturing project."
action_label = "Explore Brand & Assets"
action_url = "brand-assets.html"
body = """
As Eclipse S-CORE matures towards its 1.0 milestone, targeted for December 2026, we have relaunched the project website. The new design makes it easier to find relevant information and understand how to engage with the project.

Whether you are a developer looking for [documentation](https://eclipse-score.github.io/score/main/) and ways to contribute, a manager following the roadmap, or a stakeholder exploring the project's goals and community, the website provides a clear starting point. It brings together project information, documentation, news, events and opportunities to get involved.

Alongside the website relaunch, we have introduced a new Eclipse S-CORE logo and are establishing a shared design approach across the website, documentation, presentations and other project materials. The aim is to make S-CORE recognisable while keeping information **clear**, **consistent** and **accessible** to its different audiences.

The new Brand & Assets page brings together logo variants, colours, typography and a PowerPoint template as a starting point.
"""

[[articles.items]]
date = "November 3, 2026"
title = "Eclipse S-CORE 0.10 is here!"
image = "images/news/score-v0-10-release.svg"
image_alt = "Eclipse S-CORE 0.10 release graphic highlighting per-module tests, stakeholder-linked integration tests, and CI-generated SBOMs."
summary = "A new milestone release with stronger integration testing, SBOM generation, and updated modules and developer tooling."
action_label = "Read the 0.10 release notes"
action_url = "https://eclipse-score.github.io/reference_integration/v0.10.0/s_core_v_1/releases/releases.html"
external = true
body = """
Eclipse S-CORE 0.10 brings together updated platform modules and a more rigorous reference-integration workflow.

Highlights include per-module testing against pinned integration dependencies, platform integration tests linked to stakeholder requirements, and a software bill of materials (SBOM) generated in CI. The release also updates Bazel to 8.8.2, adds the Tools and Devcontainer infrastructure modules, and improves verification reports and documentation bundles.

**Upgrading from v0.9?** Review the release notes for breaking changes to the module-test workflow, QNX image paths, Persistency's KVS API and JSON format, and Lifecycle configuration.

0.10 advances the project’s quality-managed platform. It is not a production release or a safety certification; the release does not include completed safety argumentation and assessment.
"""

[[articles.items]]
date = "September 7, 2026"
title = "Eclipse S-CORE 0.9 Milestone"
body = """
We are happy to announce the release of the Eclipse S-CORE 0.9 milestone. This update introduces architectural enhancements, new capabilities, and stability improvements.

#### What's New in 0.9?

This milestone represents a significant step forward in improving platform integration, build reproducibility, and system configuration capabilities. It focuses on implementing our unified integration strategy, introducing a dedicated configuration management service, and updating our toolchains. Here are some of the highlights from this release:

#### Core Platform Enhancements

- **Configuration Management:** Newly integrated into the platform, providing a dedicated configuration daemon and proxy API for platform-wide configuration handling.
- **Baselibs:** Our foundational libraries have been updated with stability fixes and now include an integrated workaround patch for QNX 8 event polling.
- **Persistency:** This release introduces stability improvements to the persistency module, ensuring reliable non-volatile key-value data storage.
- **Logging:** The logging framework has been updated, alongside a new logging demo application in the reference integration to demonstrate diagnostic workflows.
- **Time:** The time abstraction module has been updated to align timing APIs with the latest foundational libraries.
- **Kyron:** Maintained at stable baselines for deterministic time synchronization and service management.

#### Developer Experience, Integration, and Tooling

- **Reference Integration:** Updated to Bazel 8.6.0 and includes the new logging demo.
- **Bazel Platforms:** Reached its first major version, establishing a stable baseline for target hardware and operating system definitions.
- **Docs-as-Code:** The documentation-as-code toolchain has received a major version upgrade, improving documentation generation and traceability.
- **ITF (Integration Testing Framework):** Enhanced integration test runners and execution fixtures across local, containerized, and emulated target environments.
- **Process Description:** Updated and renamed to `score_process_description` in the Bazel registry for consistent governance across the project.
- **Tooling:** Development utilities have been upgraded with an integration patch to maintain continuous support for `rust_coverage_report`.
- **Bazel CPP Toolchain:** Maintained to ensure seamless compilation across supported target toolchains.
"""

[[articles.items]]
date = "July 28, 2026"
title = "Eclipse S-CORE has reached release gate v0.8!"
body = """
This milestone raises the bar for what every module in scope for v1.0 has to demonstrate: complete, reviewed requirements and architecture documentation, including the safety artifacts that some modules had previously been able to defer. Meeting that bar is a multi-release effort, and v0.8 marks the point where members committed to it project-wide.

It is important to note that release gate v0.8 remains within QM (quality-managed) status. It is a structured step on the roadmap toward a safety-certifiable v1.0, not the certification itself.

The project's trajectory toward v1.0 is defined by exactly this kind of rigor: building the documented evidence that safety-critical use requires, one release gate at a time, rather than asserting it upfront.

The current status of all modules across each process area is tracked on the public [S-CORE release roadmap](https://eclipse-score.github.io/score/main/score_releases/index.html#releases).

Interested in contributing to what comes next? Visit the [Get Involved page](https://eclipse.dev/score/how_to_contribute.html) to find ways to participate.
"""

[[articles.items]]
date = "May 12, 2026"
title = "Eclipse S-CORE 0.7 is here!"
action_label = "Get started with Eclipse S-CORE 0.7"
action_url = "https://github.com/eclipse-score/reference_integration/releases/tag/v0.7.0"
external = true
body = """
The Eclipse Safe Open Vehicle Core (S-CORE) community is happy to announce the release of version 0.7.0. This significant update introduces a host of new features, enhancements, and stability improvements, reinforcing our commitment to providing an open and safe platform for the next generation of vehicle software.

With our "Open by Choice - Safe by Design" philosophy, we are paving the way for a new era of collaborative development in the automotive sector. The 0.7 release marks a major milestone in our journey.

#### What's New in 0.7?

While earlier releases focused on establishing the foundational architecture and introducing core capabilities, release 0.7 represents a significant step forward in the maturity of the platform. This version is centered on refinement and stabilization. We have concentrated on hardening the existing feature set, improving performance across the board, and enhancing the overall developer experience. This makes S-CORE not just more powerful, but also more robust and easier to adopt for complex automotive projects.

Here are some of the highlights from this release:

#### Core Platform Enhancements

- **Baselibs (v0.2.7):** Our foundational libraries have been updated for better performance and stability, ensuring a rock-solid base for your applications.
- **Communication (v0.2.1):** We've improved our communication stack, making it easier to build robust and efficient inter-process communication.
- **Persistency (v0.3.2):** This release introduces enhancements to our persistency module, allowing for more reliable and flexible data storage solutions.
- **Logging (v0.2.0):** Our logging framework has been updated to provide more structured and insightful diagnostics, making it easier to debug and monitor your systems.
- **Orchestrator (v0.1.1):** The orchestrator has been refined to offer more precise control over service management and deployment.
- **Kyron (v0.1.2):** Our time synchronization module, Kyron, has been updated for greater accuracy, a critical feature for distributed automotive systems.
- **Lifecycle & Health Management (v0.2.0):** We've enhanced our lifecycle and health management capabilities, providing more robust mechanisms for monitoring and managing the state of your applications.

#### Developer Experience and Tooling

- **Reference Integration (v0.7):** The reference integration has been updated to bring all the new features and improvements together in a single, coherent package.
- **Process Description (v1.5.4):** We've improved our process description models, allowing for a more precise and expressive definition of system behavior.
- **Docs-as-Code (v4.0.3):** Our documentation-as-code toolchain has been upgraded, making it easier to create and maintain high-quality documentation.
- **Tooling (v1.1.2):** We've made several improvements to our development tools to streamline your workflow.
- **ITF (Integration Testing Framework) (v0.3.0) & Test Scenarios (v0.4.1):** Our testing frameworks have been enhanced to provide more comprehensive and efficient testing capabilities.
- **Bazel CPP Toolchain (v0.5.1):** The Bazel C++ toolchain has been updated to support the latest features and provide a more seamless build experience.
"""

[[articles.items]]
date = "April 24, 2026"
title = "OCX 2026: Community and Collaboration Drive the Future of Eclipse S-CORE"
image = "images/news/OCX26.png"
image_alt = "Open Community Experience 2026"
action_label = "Get involved with S-CORE"
action_url = "https://github.com/eclipse-score"
external = true
body = """
**BRUSSELS, BE** - The Eclipse Foundation's Open Community Experience (OCX) 2026 has successfully concluded, marking another milestone for open source innovation. The three-day event brought together developers, industry leaders, and researchers from around the globe for an inspiring series of collaborative sessions. For the Eclipse S-CORE project, it was a particularly impactful gathering, filled with deep dives into the future of the Software-Defined Vehicle (SDV).

Discussions throughout the automotive track highlighted the project's growing maturity and strategic relevance, with several key presentations demonstrating the community's progress.

Setting the stage, a joint presentation by Björn Reistel and Philipp Ahmann (ETAS GmbH) titled, *"Eclipse S-CORE: Open by Choice. Safe by Design. Driving Automotive Innovation Together!"* provided a comprehensive overview of the project's current status and its clear roadmap toward production readiness. Their talk underscored the advanced processes and the immense collaborative effort required to meet stringent automotive standards like ISO 26262.

Functional safety, security, and reliability were central themes. Dr. Oliver Pajonk (Elektrobit) showcased the integration of Eclipse S-CORE with Elektrobit corbos Linux for Safety Applications, demonstrating a concrete, functionally safe software stack. This was complemented by Ulrich Huber (BMW AG) presenting an innovative, automated approach to enabling functional safety in open-source projects. Further deep dives included a session from Michael Schneider (AUMOVIO Germany GmbH) on critical cybersecurity challenges, and one from Isabella Stilkerich and Johannes Lex (Schaeffler Technologies), who presented a research project on increasing fault tolerance in new E/E architectures and an approach to examining system properties to increase system reliability.

A presentation by Thilo Schmitt and Alexander Mohr (Mercedes-Benz Tech Innovation) on Eclipse OpenSOVD explained how the project is creating a production-grade standard for vehicle diagnostics through open collaboration and how this integrated with the Eclipse S-CORE project. Laying out a path for other projects integrating with Eclipse S-CORE.

Another highlight was the presentation on Eclipse OpenSOVD by Thilo Schmitt (Mercedes-Benz Tech Innovation), which demonstrated a clear model for ecosystem collaboration. He explained how OpenSOVD provides a production-grade standard for vehicle diagnostics by deeply integrating with the Eclipse S-CORE platform. This process now serves as a valuable blueprint, showing a successful pathway for other projects to integrate into the S-CORE landscape.

The collective message from OCX 2026 is clear: the Eclipse S-CORE community is vibrant, growing, and collaboratively building the safe, secure, and open foundation for the future of automotive software. The insights and partnerships forged at this event will undoubtedly accelerate our journey toward a more open and scalable SDV landscape.

#### Interested to join? Get involved!

As the next opportunity, the Eclipse S-CORE and Eclipse OpenSOVD projects will conduct a joint workshop to align further integration and next steps in alignment of process and collaboration:

**S-CORE & OpenSOVD Integration Workshop**

- **Date:** May 20, 2026
- **Location:** Mercedes-Benz Tech Innovation (MBTI) facilities, Wilhelm-Runge-Str. 11, 89081 Ulm, Germany.
- **Participation:** Remote participation will be available; however, on-site attendance is strongly encouraged to ensure an effective and collaborative session.
"""

[[articles.items]]
date = "March 23, 2026"
title = "Shape the Future: Call for S-CORE Contributors & Maintainers!"
action_label = "Visit S-CORE on GitHub"
action_url = "https://github.com/eclipse-score"
external = true
body = """
Eclipse S-CORE is actively seeking passionate contributors and dedicated maintainers to join us in shaping the core building blocks of the software-defined vehicle stack. This is a unique opportunity to actively influence, build, and maintain an open, consistent software foundation for the automotive industry's future.

We are specifically looking to expand our expertise and manpower in the following critical areas:

- **Generative AI (GenAI):** Help us define and integrate intelligent solutions into the S-CORE ecosystem. [Learn more about GenAI opportunities](https://github.com/eclipse-score/score/issues/1767?utm_campaign=14701658-S-CORE&utm_content=373839234&utm_medium=social&utm_source=linkedin&hss_channel=lcp-82366226)
- **AI Platform / Inference Engine:** Drive the development of robust, automotive-grade AI execution capabilities within S-CORE. [Explore AI Platform / Inference Engine roles](https://github.com/eclipse-score/score/issues/1768?utm_campaign=14701658-S-CORE&utm_content=373839234&utm_medium=social&utm_source=linkedin&hss_channel=lcp-82366226)
- **Security & Cryptography:** Strengthen the security posture of S-CORE, ensuring trust and integrity for safety-critical applications. [Discover Security & Cryptography challenges](https://github.com/eclipse-score/score/issues/2054?utm_campaign=14701658-S-CORE&utm_content=373839234&utm_medium=social&utm_source=linkedin&hss_channel=lcp-82366226)

**What we are looking for:**

- Innovative implementation concepts.
- Proposals for integrating existing open-source components.
- New module proposals that align with S-CORE's strategic objectives.

**How to contribute:**

Ready to make an impact? Submit your detailed proposal via our defined process: [Submit your proposal here](https://github.com/eclipse-score/score/issues/1571?utm_campaign=14701658-S-CORE&utm_content=373839234&utm_medium=social&utm_source=linkedin&hss_channel=lcp-82366226#issue-3289568769).

**What happens next:**

Selected contributions will be presented and discussed in the upcoming Architecture Community Workshop in April 2026. This workshop will be held either face-to-face or online, decision to be announced soon.

**Important dates:**

- **Submission deadline:** April 4, 2026
- **Workshop format decision:** April 6, 2026

Join us in building the open, consistent software stack for the next generation of vehicles!
"""

[[articles.items]]
date = "Feb 23, 2026"
title = "Revoked: Eclipse S-CORE v0.6.0 Milestone Released!"
body = """
Revoked: The milestone release was revoked due to incompatibility of some modules.

#### What's new in v0.6.0

- **Dual-Language Platform:** S-CORE now offers equal support for C++ and Rust, with 5 modules featuring Rust APIs and integration of the Ferrocene safety-critical Rust toolchain.
- **Platform Expansion:** Two major new modules added:
  - **Baselibs Rust:** Foundation utilities for Rust development.
  - **Lifecycle & Health Management:** Launch Manager and Health Monitoring for robust process supervision.
- **Enhanced Capabilities:** Rust backends for Persistency, Communication, and Logging, an interactive example menu, and full CI/CD automation with a unified Bazel module.
- **Matured Infrastructure:** A comprehensive S-CORE Handbook, enhanced ISO 26262/21434 & ASPICE 4.0 process compliance, and updates for QNX, Red Hat AutoSD, and more.
"""

[[articles.items]]
date = "Nov 6th, 2025"
title = "Eclipse S-CORE 0.5 - What’s inside the first public release"
image = "images/news/s-core_05_release_teaser.png"
image_alt = "Eclipse S-CORE 0.5 release teaser"
summary = "The first version of Eclipse S-CORE (Safe Open Vehicle Core) lays the groundwork for open, safety-ready automotive software."
source = "Eclipse SDV WG LinkedIn"
action_label = "Read more and discuss"
action_url = "https://www.linkedin.com/posts/software-defined-vehicle_s-core-05-release-activity-7392145693861363712-JWqw"
external = true

[[articles.items]]
date = "Sept 30, 2025"
title = "Eclipse S-CORE: A new approach to building automotive software together"
image = "images/news/EF_Newsletter_2025_09.PNG"
image_alt = "Eclipse Foundation newsletter featuring S-CORE"
summary = "By Valerie Hasler and Memsud Godinjak."
action_label = "Read more"
action_url = "https://newsroom.eclipse.org/eclipse-newsletter/2025/september/eclipse-s-core-new-approach-building-automotive-software-together"
external = true
+++
