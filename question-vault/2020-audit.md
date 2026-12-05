# Legacy Cambridge 9608 Computer Science — syllabus audit

## Scope

The StudyHub catalogue contains the November 2020 Cambridge AS & A Level Computer Science 9608 series. The 2020 syllabus is distinct from the 9618 syllabus introduced for examinations from 2021. The June 2020 sitting was cancelled, so the current 2020 catalogue entry is limited to the November series.

## Source syllabus

- Cambridge International AS & A Level Computer Science 9608, syllabus for examination in June and November 2020, Version 2 (April 2019): https://mes.govmu.org/mes/2020/pdf/9608_y20_sy.pdf
- The 2020 syllabus states there are no significant changes affecting teaching and sets out four sections: Paper 1 Theory Fundamentals, Paper 2 Fundamental Problem-solving and Programming Skills, Paper 3 Advanced Theory, and Paper 4 Further Problem-solving and Programming Skills.
- The syllabus defines AS as Sections 1 and 2, and the full A Level as Sections 1–4. Its topics have therefore been modelled as four distinct paper trees.
- Cambridge's 9618 syllabus states there is no carry-forward from 9608. StudyHub must not classify 9608 questions using 9618 topic IDs.

## Legacy topic-tree implementation

- Added a separate 9608 topic tree for Papers 1–4 in useful-tools/workload-manager/workload-data.js, used by the Topical Navigator only.
- Paper 1 includes sections 1.1–1.8 and all listed subtopics.
- Paper 2 includes sections 2.1–2.4 and all listed subtopics.
- Paper 3 includes sections 3.1–3.6 and all listed subtopics.
- Paper 4 includes sections 4.1–4.4 and all listed subtopics.
- The Navigator switches to the 9608 tree only when a pre-2021 CS year is selected. It restores the current 9618 tree for 2021 onward or when the year filter is cleared.
- 9608 question references will not link to the 9618 Workload Manager mistake log because that tracker uses the current 9618 syllabus taxonomy.

## Mapping status

## November 2020 Paper 1 mapping audit

The following exact QP/MS pairs were checked. Each question was reviewed against its matching mark scheme and classified against the 2020 9608 syllabus tree. The original CAIE PDFs are hosted as direct files by Dynamic Papers; the catalogue uses these verified links for these six resources.

| Component | Questions mapped | Question paper | Mark scheme |
|---|---:|---|---|
| 9608/11 O/N/20 | 8 | [QP](https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_11.pdf) | [MS](https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_11.pdf) |
| 9608/12 O/N/20 | 7 | [QP](https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_12.pdf) | [MS](https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_12.pdf) |
| 9608/13 O/N/20 | 7 | [QP](https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_13.pdf) | [MS](https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_13.pdf) |

### 9608/11 O/N/20

- Q1: language translators — 1.5.4
- Q2: relational database design, normalisation, DDL/DML, validation and authentication — 1.6.1, 1.6.2, 1.8.1–1.8.3
- Q3: professional ethics and software licensing — 1.7.1, 1.7.2
- Q4: assembly instructions, instruction set and addressing modes — 1.4.3, 1.4.4
- Q5: live streaming, video frames and video format — 1.1.2, 1.1.4, 1.2.1
- Q6: binary, two's-complement, hexadecimal and BCD representation — 1.1.1
- Q7: sound sampling — 1.1.3
- Q8: private/public IP addressing and URL-to-IP resolution — 1.2.1, 1.2.2

### 9608/12 O/N/20

- Q1: numeric and ASCII character representation — 1.1.1
- Q2: run-length encoding — 1.1.5
- Q3: Von Neumann architecture, registers, fetch-execute and assembly-language tracing — 1.4.1–1.4.4
- Q4: logic expression, truth table and logic gates — 1.3.3
- Q5: relational database, DBMS, normalisation, SQL, validation, security and backup — 1.6.1, 1.6.2, 1.8.1–1.8.3
- Q6: professional ethics — 1.7.1
- Q7: IPv4/IPv6 and static/dynamic IP addressing — 1.2.1, 1.2.2

### 9608/13 O/N/20

- Q1: utility programs — 1.5.2
- Q2: video frame rate, resolution and encoding — 1.1.2, 1.1.4
- Q3: compiler/interpreter use — 1.5.4
- Q4: internet connectivity, IP addressing and parity checks — 1.2.1, 1.2.2, 1.6.2
- Q5: CPU registers, buses, fetch-execute cycle, assembly instructions and binary representation — 1.1.1, 1.4.1–1.4.4
- Q6: professional ethics and software licences — 1.7.1, 1.7.2
- Q7: vector graphics, image representation, resolution and lossy compression — 1.1.2, 1.1.5

## November 2020 Paper 2 mapping audit

The exact question papers, matching mark schemes and matching pre-release materials were checked for all three variants. Each QP and MS cover confirms Paper 2 Fundamental Problem-solving and Programming Skills, October/November 2020, maximum mark 75. The pre-release materials are preparation resources, not exam inserts, and are shown separately in the paper catalogue.

| Component | Questions mapped | Question paper | Mark scheme | Pre-release material |
|---|---:|---|---|---|
| 9608/21 O/N/20 | 5 | [QP](https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_21.pdf) | [MS](https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_21.pdf) | [Pre-release](https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_pm_21.pdf) |
| 9608/22 O/N/20 | 5 | [QP](https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_22.pdf) | [MS](https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_22.pdf) | [Pre-release](https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_pm_22.pdf?dl=1) |
| 9608/23 O/N/20 | 5 | [QP](https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_23.pdf) | [MS](https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_23.pdf) | [Pre-release](https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_pm_23.pdf) |

### 9608/21 O/N/20

- Q1: software development stages, maintenance types, transferable programming skills, identifiers and Boolean expressions — 2.1.3, 2.1.4, 2.3.1, 2.3.2, 2.3.5
- Q2: string-cleaning procedure, loops, selection, built-in functions and scope — 2.3.1, 2.3.3–2.3.6
- Q3: text-file processing, procedures, parameter handling, error types, debugging and library subroutines — 2.2.3, 2.3.6, 2.4.1–2.4.3
- Q4: formatted-output function, parameters and test data — 2.3.1, 2.3.5, 2.4.2, 2.4.3
- Q5: hashtag parsing, arrays, modules, loops and string functions — 2.2.2, 2.3.1, 2.3.3–2.3.6, 2.4.1

### 9608/22 O/N/20

- Q1: algorithm concepts, data types, arrays/files, assignment, Boolean expressions and black-box testing — 2.1.1, 2.2.1–2.2.3, 2.3.1, 2.3.5, 2.4.2
- Q2: string functions, decomposition, function implementation and test data — 2.1.1, 2.3.1, 2.3.5, 2.3.6, 2.4.1, 2.4.2
- Q3: counting odd/even digits using selection, iteration and a flowchart — 2.1.1, 2.3.3, 2.3.4
- Q4: string-comparison function, trace table, debugging, test data and IDE features — 2.3.1, 2.3.5, 2.4.2, 2.4.3
- Q5: hashtag arrays, modular procedures, text-file backup/load and file handling — 2.2.2, 2.2.3, 2.3.1, 2.3.3, 2.3.4, 2.3.6, 2.4.1

### 9608/23 O/N/20

- Q1: stepwise refinement, data types, transferable skills and debugging — 2.1.1, 2.2.1, 2.3.2, 2.4.2, 2.4.3
- Q2: algorithm and flowchart for processing class marks, counting and averaging — 2.1.1, 2.2.2, 2.3.3, 2.3.4, 2.4.1
- Q3: bubble sort, search function, array processing and algorithm maintenance — 2.1.1, 2.1.3, 2.1.4, 2.2.2, 2.3.6, 2.4.1
- Q4: parameter passing by value/by reference and program modules — 2.3.1, 2.3.6
- Q5: hashtag processing with arrays, string functions, modular procedures and iteration — 2.2.2, 2.3.1, 2.3.3–2.3.6, 2.4.1

The 2020 legacy Paper 2 O/N slice now contains **15 topic-level question references** (5 + 5 + 5). Combined with Paper 1, the 2020 legacy CS AS papers now have **37 mapped references**. Remaining 2020 legacy components: Paper 3 /31, /32, /33 and Paper 4 /41, /42, /43; each requires exact QP/MS review, with pre-release material review for Paper 4.
