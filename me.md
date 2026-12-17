---
layout: default
title: "About Me"
permalink: /me
extra_css:
  - /css/me.css
extra_js:
  - /script/me-skills.js
---

# About Me

## <span style="color: var(--color-accent2);"><i class="fa fa-scroll"></i></span> Background

I'm a software engineer with a passion for invention, efficient design, security, and creativity.
I enjoy software development, exploring software security, writing, and generally creating things in my free time.

Check out my engineering experience, areas of expertise, or some of my projects, below.
Feel free to browse the site and make use of the various tools I've built.

Thanks for stopping by!

### Timeline

<div class="career-timeline">
    <div class="career-entry">
        <span class="career-date">Aug 2024 – Present</span>
        <h5 class="career-title">Microsoft — Software Engineer</h5>
        <p>
            I'm an engineer at Microsoft.
            I currently work on the <a href="https://azure.microsoft.com/en-us/solutions/confidential-compute/">Azure Confidential Compute</a> platform, which aims to keep sensitive data secure mid-execution using hardware-based Trusted Execution Environments.
            (For more information on CC, see the <a href="https://confidentialcomputing.io/">Confidential Computing Consortium</a>.)
        </p>
        <ul>
            <li>
                Building the software stack for <a href="https://learn.microsoft.com/en-us/azure/security/fundamentals/azure-integrated-hardware-security-module-overview">Azure Integrated HSM</a> (<b>HSM</b> = <b>Hardware Security Module</b>)
            </li>
                <ul>
                    <li>
                        Innovating & collaborating across user-space guest stack, host stack, drivers, and firmware
                    </li>
                    <li>
                        Engineering at a global scale across Azure
                    </li>
                </ul>
            <li>
                Leading innovations in AI-assisted/agentic software engineering
            </li>
                <ul>
                    <li>
                        Building frameworks for accelerating software development with agents
                    </li>
                    <li>
                        Standardizing AI practices and tooling across my org
                    </li>
                    <li>
                        Automating incident investigation & management
                    </li>
                </ul>
        </ul>
    </div>
    <div class="career-entry">
        <span class="career-date">Aug 2022 – Aug 2024</span>
        <h5 class="career-title">Microsoft — Security Verification Engineer</h5>
        <p>
            I began my journey at Microsoft working on low-level security projects involving speculative-execution side-channel attacks (such as <a href="https://spectreattack.com">Spectre and Meltdown</a>) and other architectural attacks.
            <br>
            <ul>
                <li>
                    Worked on the <a href="https://www.microsoft.com/en-us/surface/do-more-with-surface/microsoft-pluton-the-heart-of-surface-security">Pluton security processor</a> and the security verification of the <a href="https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/cobalt-overview">Cobalt 100 and Cobalt 200 Arm processors</a>
                </li>
                <li>
                    Contributed to <a href="https://microsoft.github.io/side-channel-fuzzer">Microsoft's side-channel vulnerability fuzzing system</a>
                </li>
                <li>
                    Awarded a US Patent (<code>US-20250005164-A1</code>) for building a system that fuzz-tested to detect the Spectre CPU vulnerability in simulated CPU hardware
                </li>
                <li>
                    Led the integration of AI/LLMs into my org's day-to-day workflows. (Ex: Image processing for converting architecture diagrams into executable code.)
                </li>
            </ul>
        </p>
    </div>
    <div class="career-entry">
        <span class="career-date">Aug 2020 – May 2022</span>
        <h5 class="career-title">Virginia Tech — Master's Degree</h5>
        <p>
            I completed my Master's Degree in Computer Science at Virginia Tech, where I learned the ins and outs of software fuzzing.
            I created <i>Gurthang</i>, a fuzzing framework designed specifically for fuzz-testing web servers.
            It's a fuzzing harness for AFL++ capable of sending multiple payloads to a web server simultaneously, allowing for effective testing for concurrency-related bugs induced when servers handle multiple requests at once.
            <a href="/gurthang">Read more about it here!</a>
        </p>
    </div>
    <div class="career-entry">
        <span class="career-date">Aug 2019 – May 2022</span>
        <h5 class="career-title">Virginia Tech Computer Science — Teaching Assistant</h5>
        <p>
            I worked as a Teaching Assistant with the Virginia Tech Computer Science department for five semesters. I spent four of those five semesters working on CS 3214 - Computer Systems, both as an undergraduate and graduate TA.
            This class is notorious for its challenging assignments and comprehensive C-based software engineering projects.
            I absolutely loved it; it sparked my passion for lower-level OS/systems-level software.
        </p>
        <p>
            I had the opportunity to assist hundreds of students with complex systems programming projects involving Linux processes, multithreading, memory management, virtualization, security, and networking, all with a heavy emphasis on writing robust and high-performing code.
        </p>
    </div>
</div>

### Skills

<div class="skills-categories">
<section class="skills-category skills-category--conceptual" aria-labelledby="skills-conceptual">
    <div class="skills-cloud">
        <div class="skills-sphere">
            <h4 id="skills-conceptual">Conceptual</h4>
        </div>
        <ul class="skills-list" role="list">
            <li class="skill-chip">Software Engineering</li>
            <li class="skill-chip">Object-Oriented Programming</li>
            <li class="skill-chip">Operating Systems</li>
            <li class="skill-chip">Processes</li>
            <li class="skill-chip">Multithreading</li>
            <li class="skill-chip">Memory Management</li>
            <li class="skill-chip">Networking</li>
            <li class="skill-chip">Virtualization</li>
            <li class="skill-chip">Algorithms &amp; Data Structures</li>
            <li class="skill-chip">Linux Kernel</li>
        </ul>
    </div>
</section>
<section class="skills-category skills-category--security" aria-labelledby="skills-security">
    <div class="skills-cloud">
        <div class="skills-sphere">
            <h4 id="skills-security">Security</h4>
        </div>
        <ul class="skills-list" role="list">
            <li class="skill-chip">Software Security</li>
            <li class="skill-chip">Cryptography</li>
            <li class="skill-chip">Threat Modeling</li>
            <li class="skill-chip">Fuzzing</li>
            <li class="skill-chip skill-chip--linked"><a href="https://llvm.org/docs/LibFuzzer.html">libFuzzer</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://aflplus.plus/">AFL/AFL++</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://github.com/rust-fuzz/cargo-fuzz">cargo-fuzz</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://nmap.org/">nmap</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://www.tcpdump.org/">tcpdump</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://www.wireshark.org/">Wireshark</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://portswigger.net/burp">Burp Suite</a></li>
            <li class="skill-chip">Cache Timing Attacks</li>
            <li class="skill-chip">Speculative Execution Attacks</li>
        </ul>
    </div>
</section>
<section class="skills-category skills-category--ai" aria-labelledby="skills-ai">
    <div class="skills-cloud">
        <div class="skills-sphere">
            <h4 id="skills-ai">AI</h4>
        </div>
        <ul class="skills-list" role="list">
            <li class="skill-chip skill-chip--linked"><a href="https://modelcontextprotocol.io">Model Context Protocol (MCP)</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://docs.github.com/en/copilot">GitHub Copilot</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://agentskills.io">Skills</a></li>
            <li class="skill-chip">Agents</li>
            <li class="skill-chip">Multi-Agent Orchestration</li>
            <li class="skill-chip">Software Factories</li>
        </ul>
    </div>
</section>
<section class="skills-category skills-category--languages" aria-labelledby="skills-languages">
    <div class="skills-cloud">
        <div class="skills-sphere">
            <h4 id="skills-languages">Languages</h4>
        </div>
        <ul class="skills-list" role="list">
            <li class="skill-chip skill-chip--linked"><a href="https://rust-lang.org">Rust</a></li>
            <li class="skill-chip">C</li>
            <li class="skill-chip">C++</li>
            <li class="skill-chip">x86 Assembly</li>
            <li class="skill-chip">Arm64 Assembly</li>
            <li class="skill-chip skill-chip--linked"><a href="https://python.org">Python</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://www.gnu.org/software/bash/">Bash Scripting</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://learn.microsoft.com/en-us/powershell/scripting/overview">PowerShell Scripting</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://dev.java/learn/">Java</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://learn.microsoft.com/en-us/dotnet/csharp/">C#</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://www.vim.org/">Vim Script</a></li>
        </ul>
    </div>
</section>
<section class="skills-category skills-category--tools" aria-labelledby="skills-tools">
    <div class="skills-cloud">
        <div class="skills-sphere">
            <h4 id="skills-tools">Tools</h4>
        </div>
        <ul class="skills-list" role="list">
            <li class="skill-chip skill-chip--linked"><a href="https://www.gnu.org/software/gdb/">GDB</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/">WinDBG</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://valgrind.org/">Valgrind</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://www.qemu.org/documentation/">QEMU</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://strace.io/">strace</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://git-scm.com/docs">Git</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://www.vim.org/">Vim</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://docs.github.com/en">GitHub</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://learn.microsoft.com/en-us/azure/azure-portal/azure-portal-overview">Azure CLI / Web Portal</a></li>
            <li class="skill-chip skill-chip--linked"><a href="https://learn.microsoft.com/en-us/azure/devops/">Azure DevOps</a></li>
        </ul>
    </div>
</section>
</div>

---

## <span style="color: var(--color-accent2);"><i class="fas fa-hammer"></i></span> Projects

Creation is one of my greatest passions in life.
Here are some notable mentions of things I've created (or am still creating):

* [shuggtools](https://github.com/cwshugg/shuggtools) - My dotfiles, scripts, vim configurations, and everything else that I use to set up my command-line environment.
* [Custom QMK firmware](https://github.com/cwshugg/qmk), for a mechanical keyboard I built.

I'm a big enthusiast of note-taking and building a personal "[second brain](https://fortelabs.com/blog/basboverview/);" it's enabled me to store and retrieve huge amounts of useful information, which makes me a better engineer.
As part of this effort, I've built some tooling to help me track to-dos and keep my notes organized:

* [ragtag](https://github.com/cwshugg/ragtag) - A command-line tool for tagging notes and tracking tasks in arbitrary plain-text note files (in any format).
* [ragtag.vim](https://github.com/cwshugg/ragtag.vim) - A Vim plugin that enables me to use ragtag in-line when editing files in Vim.

I've created various agents and tools for AI-assisted software engineering:

* [devbots](https://github.com/cwshugg/devbots) - My team of AI agents that I work with to create high-quality software.
* [sleuthbots](https://github.com/cwshugg/sleuthbots) - My team of AI agents that I work with to investigate bugs, triage incidents, etc.
* [botbrain](https://github.com/cwshugg/botbrain) - My personal knowledge base that I feed to the agents I work with.

I've also dabbled with Vim plugins.
Here are a few I've written:

* [argonaut.vim](https://github.com/cwshugg/argonaut.vim), a plugin that provides command-line argument parsing and rich tab completion for Vim commands.
* [fops.vim](https://github.com/cwshugg/fops.vim), a plugin that provides several Vim commands for interacting with files.
* [lexicon.vim](https://github.com/cwshugg/lexicon.vim), a plugin that uses the [Datamuse API](https://www.datamuse.com/api/) to perform dictionary and thesaurus lookups in-editor.
* [merg.vim](https://github.com/cwshugg/merg.vim), a plugin that provides a cleaner interface for viewing git diffs and resolving git merge conflicts.
* [dwarrowdelf](https://github.com/cwshugg/dwarrowdelf), my custom Vim theme.

I also worked on some pretty neat projects in school. Here are some of my favorites:

* [Gurthang](/gurthang), my M.S. thesis project
* HTTP/1.1-compliant Web Server, featuring multithreading and response caching (C)
* Memory Allocator & Manager (C) (like LibC's malloc interface)
* Threadpool (C)
* Extensible Linux Shell (C)
* P2P secure & scalable messaging protocol (Rust) (senior capstone)
* Simple one-time pad encryption networking protocol (Java)
* Simplified MIPS32 assembler (C)
* Rust implementation of the Linux kernel's ramfs

Other stuff I've built into this website:

* [A variety of tools](/tools)
* [RELF](/relf), my zero-player cellular automata game

