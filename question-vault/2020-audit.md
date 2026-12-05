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

No 2020 question references have been added in this setup batch. Each 9608 question paper and its matching mark scheme must be inspected before mapping. The next batch should begin with the November 2020 Paper 1 variants /11, /12 and /13, then Paper 2 /21, /22 and /23. Papers 3 and 4 can follow as separate A Level batches.
