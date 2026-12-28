// Generated from data/papers.json, data/discussions/ and the community files by scripts/build_offline_archive.py.
const offlinePaperArchive = {
  "papers": [
    {
      "id": "non-uniform-language-identification",
      "title": "Non-Uniform Language Identification in the Limit",
      "authors": [
        "Anay Mehrotra",
        "Amin Saberi",
        "Grigoris Velegkas",
        "Carey Yi"
      ],
      "published": "2026-12-15",
      "arxiv": "2612.23785"
    },
    {
      "id": "songmae",
      "title": "SongMAE: A bioacoustic encoder for birdsong",
      "authors": [
        "George Vengrovski",
        "Timothy J Gardner"
      ],
      "published": "2026-12",
      "openreview": "MpqPwI6BRs",
      "venue": "TMLR"
    },
    {
      "id": "transformer-cookbook",
      "title": "The Transformer Cookbook",
      "authors": [
        "Andy Yang",
        "Christopher Watson",
        "Anton Xue",
        "Satwik Bhattamishra",
        "Jose Llarena",
        "William Merrill",
        "Emile Dos Santos Ferreira",
        "Anej Svete",
        "David Chiang"
      ],
      "published": "2025-10-01",
      "dateSource": "arxiv",
      "summary": "How do you choose attention weights to look up a value, or combine layers to recognize balanced brackets? The authors give explicit constructions for these tasks and collect the ingredients needed to build others.",
      "openreview": "sPshCSvDrX",
      "arxiv": "2510.00368",
      "venue": "TMLR 2026"
    },
    {
      "id": "attention-with-markov",
      "title": "Attention with Markov: A Curious Case of Single-layer Transformers",
      "authors": [
        "Ashok Vardhan Makkuva",
        "Marco Bondaschi",
        "Adway Girish",
        "Alliot Nagle",
        "Martin Jaggi",
        "Hyeji Kim",
        "Michael Gastpar"
      ],
      "published": "2025-01-22",
      "summary": "A transformer learns to predict the next state of a Markov chain. The authors identify settings where a single layer gets stuck predicting state frequencies and misses the dependence on the previous state.",
      "openreview": "SqZ0KY4qBD",
      "arxiv": "2402.04161",
      "venue": "ICLR 2025"
    },
    {
      "id": "formal-languages-survey",
      "title": "What Formal Languages Can Transformers Express? A Survey",
      "authors": [
        "Lena Strobl",
        "William Merrill",
        "Gail Weiss",
        "David Chiang",
        "Dana Angluin"
      ],
      "published": "2023-11-01",
      "summary": "Proofs about transformer expressivity can give different answers for the same language. This survey traces those differences to assumptions about the models and sets out a framework for comparing the results.",
      "arxiv": "2311.00208",
      "venue": "TACL 2024"
    },
    {
      "id": "transformers-learn-shortcuts",
      "title": "Transformers Learn Shortcuts to Automata",
      "authors": [
        "Bingbin Liu",
        "Jordan T. Ash",
        "Surbhi Goel",
        "Akshay Krishnamurthy",
        "Cyril Zhang"
      ],
      "published": "2023-02-01",
      "summary": "A finite automaton reads one symbol at a time. This paper shows how a transformer can combine many transitions in parallel, and tests which shortcuts emerge during training.",
      "openreview": "De4FYqjFueZ",
      "arxiv": "2210.10749",
      "venue": "ICLR 2023"
    },
    {
      "id": "regular-constrained-crfs",
      "title": "Constraining Linear-chain CRFs to Regular Languages",
      "authors": [
        "Sean Papay",
        "Roman Klinger",
        "Sebastian Padó"
      ],
      "published": "2022-01-28",
      "summary": "The authors use finite automata to specify which label sequences a conditional random field can produce. They incorporate those restrictions into training and decoding, and test the approach on semantic role labeling.",
      "openreview": "jbrgwbv8nD",
      "arxiv": "2106.07306",
      "venue": "ICLR 2022"
    },
    {
      "id": "thinking-like-transformers",
      "title": "Thinking Like Transformers",
      "authors": [
        "Gail Weiss",
        "Yoav Goldberg",
        "Eran Yahav"
      ],
      "published": "2021-06-13",
      "summary": "The authors introduce RASP, a small programming language that models attention and feed-forward layers. Programs for sorting and counting illustrate how to reason about the number of layers and heads a task needs.",
      "arxiv": "2106.06981",
      "venue": "ICML 2021"
    }
  ],
  "discussions": {
    "transformer-cookbook": {
      "forum": "sPshCSvDrX",
      "asOf": "2026-08-09",
      "complete": true,
      "source": {
        "label": "Latent Knowledge Experiments · OpenReview archive",
        "url": "https://huggingface.co/datasets/latkes/ai-research-index-iclr-openreview/blob/963676975fcd2ac1adf1fe81e44e8c4d25ecdb0d/raw/tmlr.jsonl"
      },
      "replies": [
        {
          "id": "D8ts091FaA",
          "replyTo": "sPshCSvDrX",
          "title": "Decision",
          "signatures": [
            "TMLR/Paper6052/Action_Editor_uvDz"
          ],
          "invitations": [
            "TMLR/Paper6052/-/Decision",
            "TMLR/Paper6052/-/Decision_Release"
          ],
          "author": "TMLR/Paper6052/Action_Editor_uvDz",
          "posted": "2025-12-22",
          "cdate": 1766418181844,
          "tcdate": 1766418181844,
          "mdate": 1766488773426,
          "tmdate": 1766488773426,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "claims_and_evidence",
              "value": "Yes"
            },
            {
              "label": "claims_explanation",
              "value": "The paper has compiled a list of practical techniques and building blocks to implement algorithms with transformers, or transformer-circuitry. While most of the material has been reported before, these reports are scattered across the literature and often embedded in papers that discuss more than the actual implementation. Compiling such a list is thus a sound and novel contribution, and it is well executed in the current manuscript (which adds quite a bit of discussion and practical considerations beyond mere reporting of the building blocks).\n\nSome initial criticism of reviewers could be resolved, and after reading the revised manuscript and author responses all reviewers agree that the paper's claims are supported by evidence and that the paper should be accepted. I agree with that verdict."
            },
            {
              "label": "audience",
              "value": "Yes"
            },
            {
              "label": "audience_explanation",
              "value": "Yes, the paper is potentially interesting to readers in several subfields covered by TMLR. Given the collection of building blocks and the practical focus, the paper may become somewhat of a practitioner's standard reference."
            },
            {
              "label": "recommendation",
              "value": "Accept as is"
            }
          ]
        },
        {
          "id": "bPzTrofaaR",
          "replyTo": "9xBFFtkgqm",
          "title": "I recommend the paper for acceptance",
          "signatures": [
            "TMLR/Paper6052/Reviewer_ybd8"
          ],
          "invitations": [
            "TMLR/Paper6052/-/Official_Comment"
          ],
          "author": "TMLR/Paper6052/Reviewer_ybd8",
          "posted": "2025-11-26",
          "cdate": 1764144870505,
          "tcdate": 1764144870505,
          "mdate": 1764144870505,
          "tmdate": 1764144870505,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "I am satisfied with answers. I think that the paper will be interesting for some researchers."
            }
          ]
        },
        {
          "id": "NpTnEbQK18",
          "replyTo": "yXNeRHiTF3",
          "title": "Update",
          "signatures": [
            "TMLR/Paper6052/Reviewer_rSer"
          ],
          "invitations": [
            "TMLR/Paper6052/-/Official_Comment"
          ],
          "author": "TMLR/Paper6052/Reviewer_rSer",
          "posted": "2025-11-26",
          "cdate": 1764144644370,
          "tcdate": 1764144644370,
          "mdate": 1764144644370,
          "tmdate": 1764144644370,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "Thanks for the changes. All my concerns are sorted. I'm recommend for acceptance."
            }
          ]
        },
        {
          "id": "TM3ehLEhg4",
          "replyTo": "sPshCSvDrX",
          "title": "List of Changes",
          "signatures": [
            "TMLR/Paper6052/Authors"
          ],
          "invitations": [
            "TMLR/Paper6052/-/Official_Comment"
          ],
          "author": "TMLR/Paper6052/Authors",
          "posted": "2025-11-21",
          "cdate": 1763767354389,
          "tcdate": 1763767354389,
          "mdate": 1763767354389,
          "tmdate": 1763767354389,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "Dear Reviewers,\n\nThank you for your careful review of our paper. We provide below a list of all changes made in this current revision, which will also be highlighted in red in the PDF. \n\n# List of Changes\n\n- expand exposition around transformer architecture in section 2.2\n- Add in the ReLU / GELU approximation behavior in section 4.6\n- fixed typos\n- added citation to RASP/Tracr in the introduction\n- added remark about architectural assumptions into the introduction\n- fixed an error in section 5.7\n- added comment about temperature scaling into section 9.1.1\n- updated table 2 and created table 3"
            }
          ]
        },
        {
          "id": "yXNeRHiTF3",
          "replyTo": "lL3B950y2C",
          "title": "Author Response Part 2",
          "signatures": [
            "TMLR/Paper6052/Authors"
          ],
          "invitations": [
            "TMLR/Paper6052/-/Official_Comment"
          ],
          "author": "TMLR/Paper6052/Authors",
          "posted": "2025-11-21",
          "cdate": 1763767276971,
          "tcdate": 1763767276971,
          "mdate": 1763767276971,
          "tmdate": 1763767276971,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "## Missing Evidence\n\n> Unquantified Approximations: The paper's primary method for bridging hard attention to soft attention is to scale queries (see the attention approximation discussion). It proposes a scaling factor τ = γ / ln(8N) and claims this can make approximation error small enough to round. This argument is presented qualitatively but lacks a worked numerical example or practical analysis of typical parameter regimes; the authors should spell out the numeric implications and provide explicit error bounds for representative N and γ values.\n\nThank you for the suggestion, and we agree this would be helpful to see. Because this construction is used to approximate specific hard-attention constructions using soft-attention, we decided to add a brief discussion of this into the Induction Heads example 9.1.1. \n\nWe wrote a generative test for index-lookup (like for the rest of the contructions), that shows that the approximation works for a number different embedding dimensions and lengths within a 1e-6 tolerance. This will be included in the code artifact with the final draft.\n\n\n## Requested Changes\n\n\n>Add a Summary Table of Assumptions. This is the most critical change for clarity. The authors must add a table that lists every major recipe (e.g., \"Index-Lookup: One-Hot,\" \"Index-Lookup: LN-Hash,\" \"Dyck-1\") and, for each, lists its key properties:\n\nWe agree that making the assumptions clear is important for clarity. We found making one table with all assumptions would require too many columns to fit neatly on one page, so we elect to present assumptions as follows:\n1. The FFN constructions (table 1) all assume ReLU activations, with the exception of multiplication. We note this one exception in text and leave others unmarked.\n2. For self-attention constructions (table 2), we list the assumed kind of attention (SMAT, UHAT, and/or AHAT) as well as any positional encodings used. Since we present multiple index-lookup constructions, we detail their assumptions in table 5.\n3. For the higher-level constructions (e.g. \"Dyck-1\") there are many assumptions, and we have presented these in a new table 3.\n\n  \n> Provide a Reproducibility Artifact (Code). The authors should provide a small, runnable code release (e.g., a Python script with numpy/PyTorch) that implements a subset of the most important recipes. This will serve as the \"convincing evidence\" that is currently missing. A good test suite would be: (i) The \"almost-orthogonal\" index lookup (ii) The \"quadratic maximization\" index lookup (iii) The soft-attention approximation demonstration, showing empirical error after applying the proposed τ scaling (iv) The Dyck-1 construction using the soft-attention approximation, to measure accuracy on strings of increasing length\n\nWith the final draft we are providing a suite of generative unit tests for each construction (using numpy, scipy and hypothesis + pytest), with cross-references to the appropriate sections. The default number of examples is 100 per construction but can be changed to a higher number for more robustness.\n\n> Add Practical Numerical Analysis. For the soft-attention approximation, the authors should add a paragraph or appendix analyzing its practicality. Using their formula τ = γ / ln(8N), they should present worked numeric examples for representative N and γ values and discuss the resulting logits and whether the approximation gives sufficiently small error for rounding in those regimes.\n\nThank you for the suggestion, we agree this would be helpful to see. Because this construction is used to approximate specific hard-attention constructions using soft-attention, we decided to add a brief discussion of this into the Induction Heads example 9.1.1. \n\n> Formalize Key Claims: For the most important constructions (like the index-lookup methods and the soft-attention approximation), the claims should be stated as formal Propositions or Lemmas with all preconditions, assumptions, and error bounds made explicit. This is more rigorous than the current \"recipe\" text.\n\nThank you for these suggestions. We will make sure to emphasize the preconditions and assumptions of the major constructions, such as the index-lookup methods and worked examples. That being said, we believe a more casual prose will make the recipes more accessible and applicable in different situations, and will opt to keep this out of most constructions for sake of readability.\n\n> Clarify Architectural Assumptions: The paper must be more explicit in the main text when a \"recipe\" departs from a standard, off-the-shelf transformer. The suggestion of adding a linear projection before LayerNorm is an architectural modification and must be clearly marked as such.\n\nThank you for this suggestion, we have made more explicit where notable architectural assumptions are made."
            }
          ]
        },
        {
          "id": "lL3B950y2C",
          "replyTo": "wrvQrKYcvd",
          "title": "Author Response Part 1",
          "signatures": [
            "TMLR/Paper6052/Authors"
          ],
          "invitations": [
            "TMLR/Paper6052/-/Official_Comment"
          ],
          "author": "TMLR/Paper6052/Authors",
          "posted": "2025-11-21",
          "cdate": 1763767264577,
          "tcdate": 1763767264577,
          "mdate": 1763767264577,
          "tmdate": 1763767264577,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "# Response to Reviewer rSer\n\n## Weaknesses\n\n\n> Idealized Assumptions: Many core recipes rely on non-standard or impractical assumptions, such as \"average-hard attention\" (e.g., the Dyck-1 construction in the Examples section), setting LayerNorm epsilon to zero (LN.ϵ=0) (see the Layer Normalization section), or requiring architectural changes like \"selective\" LayerNorm. These assumptions are interesting but depart from standard transformer architectures and deserve clearer discussion of practicality.\n\n> Reliance on Impractical Primitives: Many constructions rely on components not present in standard transformers ...\n\n\nThank you for touching on this important point. We agree a more thorough discussion of these assumptions would make for a better writeup. First, we would like to note that all assumptions we use in the cookbook are standard assumptions used throughout the literature of transformer theory in the past years and are motivated by practice [6]:\n\n- (Average-Hard Attention). This assumption has a strong precedent in the literature, appearing in early seminal papers like [5] and more recent influential works like [4] and [1]. Average-hard attention is motivated by the observed behavior of transformers in practice, which often focus attention on a small subset of positions [3]. \n- (LayerNorm). The assumptions we cite have precedent in the literature. For instance, [4] introduces the selective layernorm, and [7] use LN.ϵ=0 in their constructions. Furthermore, these theoretical results still make for good predictors of model behavior in practice; despite the assumptions, these results correctly predict that more CoT steps increase model capabilities [4] and that are able to predict length generalization in transformers [2]. \n\nNevertheless, it is still the case that we gain and lose something with each assumption. However, by collecting all these different constructions and their assumptions in one place, our writeup enables readers to see the entire landscape of assumptions and see the architectural implications of each one. For example, in Section 5.3, we put together four independently developed discovered constructions for performing a lookup operation, allowing readers to compare and contrast the various assumptions made in each one. We agree with you that we need to discuss this more, and we've expanded our manuscript, particularly in the introduction.\n\n[1] Barceló et al. Logical Languages Accepted by\nTransformer Encoders with Hard Attention. ICLR 2024.\n\n[2] Huang et al. A Formal Framework for Understanding Length Generalization in Transformers. ICLR 2025. \n\n[3] Merrill et al. Effects of parameter norm growth during transformer training: Inductive bias from gradient descent. EMNLP 2021. \n\n[4] Merrill & Sabharwal. The Expressive Power of Transformers with Chain of Thought. ICLR 2024. \n\n[5] Pérez et al. Attention is Turing-Complete. JMLR 2021. \n\n[6] Strobl et al. What formal languages can transformers express? a survey. TACL 2024.\n\n[7] Yang & Chiang. Counting Like Transformers: Compiling Temporal Counting Logic Into Softmax Transformers. COLM 2024. \n\n> Missing Practical Validation: The paper claims to be a practical cookbook but provides no empirical validation or code. It's unclear if these recipes, particularly their soft-attention approximations, work as described under real-world constraints. The paper is a collection of blueprints that often point to prior work for details, but the authors do not provide implementations or experiments that demonstrate the constructions are stable in practice, which one would expect from a cookbook.\n\n> The paper positions itself as a \"cookbook,\" which implies practical applicability ...\n\nWith the final draft we are providing a suite of generative unit tests for each construction (using numpy, scipy and hypothesis + pytest), with cross-references to the appropriate sections. The default number of examples is 100 per construction but can be changed to a higher number for more robustness."
            }
          ]
        },
        {
          "id": "9xBFFtkgqm",
          "replyTo": "LBy4baFuEo",
          "title": "Author Response",
          "signatures": [
            "TMLR/Paper6052/Authors"
          ],
          "invitations": [
            "TMLR/Paper6052/-/Official_Comment"
          ],
          "author": "TMLR/Paper6052/Authors",
          "posted": "2025-11-21",
          "cdate": 1763767184644,
          "tcdate": 1763767184644,
          "mdate": 1763767184644,
          "tmdate": 1763767184644,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "# Response to Reviewer ybd8\n\n## Requested Changes\n\n\nWe thank the reviewer for their positive reception and feedback. We address the main points below. Additionally, we refer the reviewer to our revised manuscript, where the major changes are highlighted.We thank the reviewer for their positive assessment. We address the main points below. \n\n> I am not an expert on this topic, but I have found weird that RASP language [1] is not mentioned. For me, this was one of the first papers trying to formalize, which operations transformers can do. There is a companion paper TRACR [2], which might be useful as well.\n\n\nThank you for catching this, these are indeed important references! We have accordingly added them with relevant discussion in the introduction.\n\n\n> Although the paper is very long, I would like to also see examples of use. Why knowing which types of function transformers implements is important and what can I do with it? I have hinted something above, but I would expect to learn, where and how this is used. Does it have any practical impact, or it is mostly just a theoretical work.\n\n\nKnowing which functions a transformer can implement helps us understand its fundamental strengths and limitations [1]. A major application is in the derivation of theoretical insights that can explain empirical observations and guide future development. For instance, [2] shows that chain-of-thought reasoning provably improves the expressive power of transformers, thereby providing theoretical foundations to a long-observed empirical phenomena. Another notable work is [3], which shows that width-scaling in transformers alone is insufficient to solve long sequential tasks (e.g., code execution/comprehension), and that adding depth or other mechanisms like chain-of-thought are also needed for performance. Additionally, [4] argues that transformers exploit parallel computation to solve tasks that earlier architectures cannot, which has implications towards what tasks transformers can be expected to perform well on. Theoretical results like the above rely on the constructions herein, and serve as important heuristics in high-cost engineering endeavors like architecture design, data selection, and training runs.\n\nWith the final draft we are providing a suite of generative unit tests for each construction (using numpy, scipy and hypothesis + pytest), with cross-references to the appropriate sections. The default number of examples is 100 per construction but can be changed to a higher number for more robustness.\n\n[1] Strobl et al. What formal languages can transformers express? a survey. TACL 2024.\n\n[2] Merrill et al. The Expressive Power of Transformers with Chain of Thought. ICLR 2024.\n\n[3] Liu et al. Transformers Learn Shortcuts to Automata. ICLR 2023.\n\n[4] Sanford et al. Transformers, parallel computation, and logarithmic depth. ICML 2024."
            }
          ]
        },
        {
          "id": "8I5vmarNnt",
          "replyTo": "hNHJV6kwl2",
          "title": "Author Response",
          "signatures": [
            "TMLR/Paper6052/Authors"
          ],
          "invitations": [
            "TMLR/Paper6052/-/Official_Comment"
          ],
          "author": "TMLR/Paper6052/Authors",
          "posted": "2025-11-21",
          "cdate": 1763767084773,
          "tcdate": 1763767084773,
          "mdate": 1763767084773,
          "tmdate": 1763767084773,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "# Response to Reviewer QZtd\n\n## Requested Changes\n\nWe thank the reviewer for their positive reception and feedback. We address the main points below. Additionally, we refer the reviewer to our revised manuscript, where the major changes are highlighted.\n\n\n>That said, the paper would benefit from an explicit, self-contained summary of the model architecture: ideally a short “Model at a Glance” subsection placed before each technical section. For example, you model piecewise-linear behavior via ReLU, while multiplicative interactions are approximated using a Taylor expansion of the GELU activation. Please clarify whether these two mechanisms are intended to be complementary or if they introduce overlapping, or potentially conflicting effects.\n\n\nThank you for the suggestions on how to improve our exposition. We are implementing your ideas as follows. First, we have expanded the exposition in Section 2.2, which overviews the transformer architecture, to provide a better roadmap of the remaining chapters. We also added an additional column to Table 2, showing assumptions on positional encoding for our self-attention constructions. Finally, we have clarified several architectural assumptions of specific components in later chapters where appropriate (see: new discussions on GELU).\n\n\nOur rationale is this: because transformer components are highly customizable, we felt it appropriate to present a more high-level architectural view at the beginning of the manuscript, while deferring highly specific dependency details to later. We acknowledge that a problematic scenario occurs if one wishes to use two constructions whose assumptions are incompatible. We hope that our cookbook, and the references therein, will provide a jumping-off-point for researchers to adjust details of existing \"recipes\" to create new constructions.\n\n\n\n>Finally, there are a few typos. Please proofread the submission carefully and revise. For instance, on page 31, “Thr prototypical Dyck language” should read “The prototypical Dyck language.”\n\n\nThank you for catching these. We have fixed them, as well as a few other typos."
            }
          ]
        },
        {
          "id": "wrvQrKYcvd",
          "replyTo": "sPshCSvDrX",
          "title": "Review",
          "signatures": [
            "TMLR/Paper6052/Reviewer_rSer"
          ],
          "invitations": [
            "TMLR/Paper6052/-/Review",
            "TMLR/Paper6052/-/Review_Release"
          ],
          "author": "TMLR/Paper6052/Reviewer_rSer",
          "posted": "2025-11-13",
          "cdate": 1763036302089,
          "tcdate": 1763036302089,
          "mdate": 1763036917670,
          "tmdate": 1763036917670,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "summary_of_contributions",
              "value": "The paper's primary contribution is to serve as a unified cookbook that synthesizes the fragmented literature on programming transformers. It collects and systematizes techniques for building specific, pre-defined algorithms directly into a transformer's parameters. It provides a library of concrete recipes including explicit weight matrices and bias vectors for implementing components like arithmetic, conditional logic, and various forms of attention-based table lookup. The paper concludes by showing how to assemble these components to solve more complex tasks, using induction heads and Dyck-language recognition as examples.\n\n**Key Strengths**:\n\n- Synthesis and Clarity: The paper's main strength is its value as a single, comprehensive reference. It pulls together dozens of techniques from disparate papers into one consistent notational framework, which is a significant service to the community.\n\n- Concrete and Actionable: The \"recipe\" format is excellent for teaching and reproducibility. Providing explicit parameter matrices makes the constructions tangible and removes ambiguity.\n\n- Breadth: The cookbook is thorough, covering a wide range of useful primitives from FFN-based computation and techniques using Layer Normalization that are useful for practitioners and researchers.\n\n**Key Weaknesses**:\n\n- Idealized Assumptions: Many core recipes rely on non-standard or impractical assumptions, such as \"average-hard attention\" (e.g., the Dyck-1 construction in the Examples section), setting LayerNorm epsilon to zero (LN.ϵ=0) (see the Layer Normalization section), or requiring architectural changes like \"selective\" LayerNorm. These assumptions are interesting but depart from standard transformer architectures and deserve clearer discussion of practicality.\n\n- Missing Practical Validation: The paper claims to be a practical cookbook but provides no empirical validation or code. It's unclear if these recipes, particularly their soft-attention approximations, work as described under real-world constraints. The paper is a collection of blueprints that often point to prior work for details, but the authors do not provide implementations or experiments that demonstrate the constructions are stable in practice, which one would expect from a cookbook."
            },
            {
              "label": "claims_and_evidence",
              "value": "Yes"
            },
            {
              "label": "claims_explanation",
              "value": "The paper's theoretical claims (i.e., \"if you had an idealized machine with hard attention, these weights would produce this result\") are well-supported by the mathematical constructions. However, the paper's implicit practical claim that this is a useful \"cookbook\" for understanding and building algorithms in real transformers is not supported throughly by convincing evidence. The evidence is missing in three key areas:\n\n- Reliance on Impractical Primitives: Many constructions rely on components not present in standard transformers. For example, the Dyck-1 recipe explicitly requires average-hard attention. The layernorm-hash construction relies on LN.ϵ=0 and the ability to selectively apply LN, which the paper acknowledges would require architectural modifications. The amplification trick similarly assumes LN.ϵ=0. These constructions are theoretically interesting but do not, by themselves, establish practicality for standard models.\n\n- Unquantified Approximations: The paper's primary method for bridging hard attention to soft attention is to scale queries (see the attention approximation discussion). It proposes a scaling factor τ = γ / ln(8N) and claims this can make approximation error small enough to round. This argument is presented qualitatively but lacks a worked numerical example or practical analysis of typical parameter regimes; the authors should spell out the numeric implications and provide explicit error bounds for representative N and γ values.\n\n- The paper positions itself as a \"cookbook,\" which implies practical applicability. However, as presented it is largely theoretical and lacks empirical validation, such as anonymized code artifacts or experiments, to demonstrate how these constructions perform in practice. It is unclear whether the recipes, particularly soft-attention approximations or those relying on idealized components, function as intended when implemented in common deep-learning libraries.\n\nWhile the paper provides an excellent theoretical synthesis, the absence of basic implementations or verification makes it difficult to assess practical robustness. This gap between theory and practice undermines the paper's stated goal of providing a \"foundation for... empirical investigations\", since the first empirical verification step is missing."
            },
            {
              "label": "audience",
              "value": "Yes"
            },
            {
              "label": "audience_explanation",
              "value": "Yes, the TMLR audience, which sits at the intersection of theory and practice, would be extremely interested in this work.\n\n- Interpretability Researchers: This community will find this paper invaluable. It provides a \"library of idealized circuits\" that can be used as formal hypotheses when trying to understand the mechanisms learned by real models (e.g., \"Is this model performing table lookup using a mechanism similar to the 'almost-orthogonal' recipe?\").\n\n- Theorists: Researchers working on the formal expressive power of transformers will appreciate this paper as a clean, unified, and well-organized synthesis of dozens of scattered results. The consistent notation (Section 2) alone is a valuable contribution.\n\n- Architecture Designers: The paper provides a clear functional analysis of how components like LayerNorm and positional encodings contribute to or limit a transformer's algorithmic capabilities, which could inform future architecture design.\n\nThe central problem of \"what can transformers compute and how\" is one of the most important in the field, and this paper provides a uniquely accessible and comprehensive entry point."
            },
            {
              "label": "requested_changes",
              "value": "- Add a Summary Table of Assumptions. This is the most critical change for clarity. The authors must add a table that lists every major recipe (e.g., \"Index-Lookup: One-Hot,\" \"Index-Lookup: LN-Hash,\" \"Dyck-1\") and, for each, lists its key properties:\n\n        (i) Width / Param cost (e.g., O(N), O(logN), O(1))\n\n        (ii) Dependence on N (uniform/non-uniform)\n\n        (iii) Required Primitives (e.g., \"Softmax,\" \"Hard Attention,\" \"Selective LN,\" \"LN.ϵ=0\")\n\n        (iv) Error bound or \"Practicality\" (e.g., \"Exact,\" \"Approx. (see Sec 5.7),\" \"Theoretical-only\")\n\n- Provide a Reproducibility Artifact (Code). The authors should provide a small, runnable code release (e.g., a Python script with numpy/PyTorch) that implements a subset of the most important recipes. This will serve as the \"convincing evidence\" that is currently missing. A good test suite would be:\n    (i) The \"almost-orthogonal\" index lookup\n    (ii) The \"quadratic maximization\" index lookup\n    (iii) The soft-attention approximation demonstration, showing empirical error after applying the proposed τ scaling\n    (iv) The Dyck-1 construction using the soft-attention approximation, to measure accuracy on strings of increasing length\n\n- Add Practical Numerical Analysis. For the soft-attention approximation, the authors should add a paragraph or appendix analyzing its practicality. Using their formula τ = γ / ln(8N), they should present worked numeric examples for representative N and γ values and discuss the resulting logits and whether the approximation gives sufficiently small error for rounding in those regimes.\n\n- Formalize Key Claims: For the most important constructions (like the index-lookup methods and the soft-attention approximation), the claims should be stated as formal Propositions or Lemmas with all preconditions, assumptions, and error bounds made explicit. This is more rigorous than the current \"recipe\" text.\n\n- Clarify Architectural Assumptions: The paper must be more explicit in the main text when a \"recipe\" departs from a standard, off-the-shelf transformer. The suggestion of adding a linear projection before LayerNorm is an architectural modification and must be clearly marked as such."
            },
            {
              "label": "broader_impact_concerns",
              "value": "No. This is a foundational, theoretical, and mechanistic paper. It does not introduce a new model, dataset, or application with direct, foreseeable societal impacts."
            },
            {
              "label": "additional_comments",
              "value": "I want to reiterate that this is a highly useful and valuable piece of work. The \"cookbook\" metaphor is apt, and the authors have done a great service by synthesizing scattered results. The paper is well-organized and the concrete recipes are a strong contribution.\n\nMy request for some revisions is not intended to diminish the work. Rather, it is intended to push the paper to fulfill its ambitious goal of being a practical cookbook. As presented, it is closer to an idealized theoretical cookbook. By providing code, a table of assumptions, and a practical analysis of its soft-attention approximations, the paper can be elevated to a very strong submission. I look forward to the revised version. The paper is very long and I have tried my best to follow it with my understanding; I hope these comments help the authors improve clarity, reproducibility, and practical applicability."
            }
          ]
        },
        {
          "id": "LBy4baFuEo",
          "replyTo": "sPshCSvDrX",
          "title": "Review",
          "signatures": [
            "TMLR/Paper6052/Reviewer_ybd8"
          ],
          "invitations": [
            "TMLR/Paper6052/-/Review",
            "TMLR/Paper6052/-/Review_Release"
          ],
          "author": "TMLR/Paper6052/Reviewer_ybd8",
          "posted": "2025-11-06",
          "cdate": 1762433611921,
          "tcdate": 1762433611921,
          "mdate": 1763036304503,
          "tmdate": 1763036304503,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "summary_of_contributions",
              "value": "The content of the paper is exactly what the abstract promises. \nAn overview of functions which can be either exactly implemented or very well approximated (square function) by a transformer."
            },
            {
              "label": "claims_and_evidence",
              "value": "Yes"
            },
            {
              "label": "claims_explanation",
              "value": "The paper is mostly about synthesis of the literature and as such, the claims are convincing. I admit that I have not checked the references, but I was looking at the arguments of how functions are implemented and they seems to be fine."
            },
            {
              "label": "audience",
              "value": "Yes"
            },
            {
              "label": "audience_explanation",
              "value": "The intention of the paper is to ease an entry for people interested in which function transformers can implemented exactly. For those people, this is very good. I also believe this to be quite good for researchers interested in extracting functions (computational graphs) from transformers. The last type of audience I can imagine are those, who are interested in learning algorithms and functions. The paper can tell them if the algorithm / function to be learned can be represented by transformer exactly. Personally, I have found this type of thinking frequently important for choosing the right architecture for my problem."
            },
            {
              "label": "requested_changes",
              "value": "I am not an expert on this topic, but I have found weird that RASP language [1] is not mentioned. For me, this was one of the first papers trying to formalize, which operations transformers can do. There is a companion paper TRACR [2], which might be useful as well.\n\nAlthough the paper is very long, I would like to also see examples of use. Why knowing which types of function transformers implements is important and what can I do with it? I have hinted something above, but I would expect to learn, where and how this is used. Does it have any practical impact, or it is mostly just a theoretical work.\n\n\n[1] Weiss, G., Goldberg, Y., & Yahav, E. (2021, July). Thinking like transformers. In International Conference on Machine Learning (pp. 11080-11090). PMLR.\n\n[2] Friedman, Dan, Alexander Wettig, and Danqi Chen. \"Learning transformer programs.\" Advances in Neural Information Processing Systems 36 (2023): 49044-49067.\n\n[3]  Lindner, D., Kramár, J., Farquhar, S., Rahtz, M., McGrath, T., & Mikulik, V. (2023). Tracr: Compiled transformers as a laboratory for interpretability. Advances in Neural Information Processing Systems, 36, 37876-37899."
            },
            {
              "label": "broader_impact_concerns",
              "value": "I do not see any ethical concern. I think that broader impact would be limited, mainly because the paper summarizes one aspect of understanding transformers, which few people are interested (this is not a criticism, this is statement of the fact that most people are interested in great applications)."
            }
          ]
        },
        {
          "id": "hNHJV6kwl2",
          "replyTo": "sPshCSvDrX",
          "title": "Review",
          "signatures": [
            "TMLR/Paper6052/Reviewer_QZtd"
          ],
          "invitations": [
            "TMLR/Paper6052/-/Review",
            "TMLR/Paper6052/-/Review_Release"
          ],
          "author": "TMLR/Paper6052/Reviewer_QZtd",
          "posted": "2025-10-21",
          "cdate": 1761070189009,
          "tcdate": 1761070189009,
          "mdate": 1763036304500,
          "tmdate": 1763036304500,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "summary_of_contributions",
              "value": "In this paper, authors Unifies scattered “hand-crafted transformer” results into a single, accessible cookbook that directly encodes algorithms in transformer parameters."
            },
            {
              "label": "claims_and_evidence",
              "value": "Yes"
            },
            {
              "label": "claims_explanation",
              "value": "Although no new theory or results are presented, the paper’s well-organized consolidation of existing methods serves as a useful reference for researchers."
            },
            {
              "label": "audience",
              "value": "Yes"
            },
            {
              "label": "audience_explanation",
              "value": "Given TMLR’s audience of transformer researchers, this submission would be a valuable reference for the community."
            },
            {
              "label": "requested_changes",
              "value": "Overall, I have no major concerns about the submission. In my view, it is acceptable as is and would serve as a useful reference for researchers in the transformer community.\n\nThat said, the paper would benefit from an explicit, self-contained summary of the model architecture: ideally a short “Model at a Glance” subsection placed before each technical section. For example, you model piecewise-linear behavior via ReLU, while multiplicative interactions are approximated using a Taylor expansion of the GELU activation. Please clarify whether these two mechanisms are intended to be complementary or if they introduce overlapping, or potentially conflicting effects.\n\nFinally, there are a few typos. Please proofread the submission carefully and revise. For instance, on page 31, “Thr prototypical Dyck language” should read “The prototypical Dyck language.”"
            },
            {
              "label": "broader_impact_concerns",
              "value": "Na."
            }
          ]
        }
      ]
    },
    "attention-with-markov": {
      "forum": "SqZ0KY4qBD",
      "asOf": "2026-08-09",
      "complete": true,
      "source": {
        "label": "Latent Knowledge Experiments · OpenReview archive",
        "url": "https://huggingface.co/datasets/latkes/ai-research-index-iclr-openreview/blob/3da30310cc4195da508780c1382e53950bebb458/raw/iclr2025.jsonl"
      },
      "replies": [
        {
          "id": "6eMoMIIUFA",
          "replyTo": "SqZ0KY4qBD",
          "title": "Paper Decision",
          "signatures": [
            "ICLR.cc/2025/Conference/Program_Chairs"
          ],
          "invitations": [
            "ICLR.cc/2025/Conference/Submission9590/-/Decision",
            "ICLR.cc/2025/Conference/-/Edit"
          ],
          "author": "ICLR.cc/2025/Conference/Program_Chairs",
          "posted": "2025-01-22",
          "cdate": 1737523993115,
          "tcdate": 1737523993115,
          "mdate": 1739259063668,
          "tmdate": 1739259063668,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "decision",
              "value": "Accept (Spotlight)"
            },
            {
              "label": "comment",
              "value": ""
            }
          ]
        },
        {
          "id": "B7hpuXFTBj",
          "replyTo": "SqZ0KY4qBD",
          "title": "Meta Review",
          "signatures": [
            "ICLR.cc/2025/Conference/Submission9590/Area_Chair_QD6e"
          ],
          "invitations": [
            "ICLR.cc/2025/Conference/Submission9590/-/Meta_Review",
            "ICLR.cc/2025/Conference/-/Edit"
          ],
          "author": "ICLR.cc/2025/Conference/Submission9590/Area_Chair_QD6e",
          "posted": "2024-12-20",
          "cdate": 1734691586979,
          "tcdate": 1734691586979,
          "mdate": 1738732974644,
          "tmdate": 1738732974644,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "metareview",
              "value": "This paper introduces a theoretical and empirical framework to understand how single-layer transformers learn (or fail to learn) first-order Markov chains.\n\nAfter carefully reviewing the paper and discussion, the AC believes that most major concerns have been resolved, and the remaining concerns are minor. The finding that single-layer transformers can get stuck at local minima when modeling first-order Markov chains could be valuable for future work. Therefore, the AC recommends accepting this paper.\n\nThe authors should carefully integrate all the discussions and add more emphasis on why the finding is important in the final version to further highlight the contribution."
            },
            {
              "label": "additional_comments_on_reviewer_discussion",
              "value": "This paper demonstrates that single-layer transformers can get stuck at local minima corresponding to a unigram distribution under certain conditions, whereas global minima representing the bigram distribution exist. The authors delineate conditions (such as the choice of model parameters and the presence of weight tying) that lead to either favorable global minima or unfavorable local minima.\n\nDuring the rebuttal and discussion phase, several concerns were raised by the reviewers and addressed by the authors. These concerns included: Practical Insight (*Reviewer dP9v*), Clarity of Theoretical Results and Assumptions (*Reviewer FHWC*), Attention Mechanism and Comparison to Related Work (*Reviewer pFA* and *Reviewer FHWC*).\n\nThere remains a concern about the theoretical contribution, as acknowledged by *Reviewer dP9v*: \"The theoretical results only align with part of the empirical observations but cannot explain and do not provide deeper insights...\" However, considering that the finding that single-layer transformers could potentially be valuable for and motivate future works, such as graph representation learning and causal discovery, the AC believes that this concern is not significant enough to warrant rejecting this paper."
            }
          ]
        },
        {
          "id": "cmPvvHepcX",
          "replyTo": "F2ihhT7f8k",
          "title": "Official Comments",
          "signatures": [
            "ICLR.cc/2025/Conference/Submission9590/Reviewer_FHWC"
          ],
          "invitations": [
            "ICLR.cc/2025/Conference/Submission9590/-/Official_Comment"
          ],
          "author": "ICLR.cc/2025/Conference/Submission9590/Reviewer_FHWC",
          "posted": "2024-12-03",
          "cdate": 1733215086625,
          "tcdate": 1733215086625,
          "mdate": 1733215086625,
          "tmdate": 1733215086625,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "Hi,\n\nThanks for the detailed responses. Since my concerns are addressed, I will raise the score to 6."
            }
          ]
        },
        {
          "id": "F2ihhT7f8k",
          "replyTo": "ggnvtEfzNt",
          "title": "Discussion period ending tomorrow",
          "signatures": [
            "ICLR.cc/2025/Conference/Submission9590/Authors"
          ],
          "invitations": [
            "ICLR.cc/2025/Conference/Submission9590/-/Official_Comment"
          ],
          "author": "ICLR.cc/2025/Conference/Submission9590/Authors",
          "posted": "2024-12-02",
          "cdate": 1733176967758,
          "tcdate": 1733176967758,
          "mdate": 1733176967758,
          "tmdate": 1733176967758,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "Dear Reviewer FHWC,\n\nWe sincerely appreciate the time you have taken to provide valuable feedback for our work. As we are getting closer to the end of the discussion period, could you let us know if our responses above have adequately addressed your concerns? We remain at your disposal for any further questions.\n\nIf you agree that our responses to your reviews have addressed the concerns you listed, we kindly ask that you consider whether raising your score would more accurately reflect your updated evaluation of our paper. Thank you again for your time and thoughtful comments!\n\nSincerely, The Authors"
            }
          ]
        },
        {
          "id": "LAGTa1oG2u",
          "replyTo": "HtHZNArtEU",
          "title": "Loss landscape is as important as learning dynamics and is a foundational step for dynamics analysis",
          "signatures": [
            "ICLR.cc/2025/Conference/Submission9590/Authors"
          ],
          "invitations": [
            "ICLR.cc/2025/Conference/Submission9590/-/Official_Comment"
          ],
          "author": "ICLR.cc/2025/Conference/Submission9590/Authors",
          "posted": "2024-12-02",
          "cdate": 1733176843608,
          "tcdate": 1733176843608,
          "mdate": 1733176843608,
          "tmdate": 1733176843608,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "We thank the reviewer for their prompt response and explaining their rationale.\n\nWhile we agree that dynamics-based analysis is important to understand the **why** part of the curious phenomenon, we strongly believe that characterizing the **what** part is also equally important, which is the focus of our paper. A precise understanding of the loss landscape is a foundational step for any comprehensive gradient-dynamics analysis, making our thorough investigation a necessary first step. Given the depth and breadth of our results on the loss landscape, we chose to focus exclusively on this aspect in the current paper for the sake of clarity and brevity. This approach also lays a clear foundation for future dynamics-based analysis, as demonstrated in the concurrent work of [1]."
            }
          ]
        },
        {
          "id": "NNVDsFdeV3",
          "replyTo": "fdFpvu1G4Z",
          "title": "Official Comment",
          "signatures": [
            "ICLR.cc/2025/Conference/Submission9590/Authors"
          ],
          "invitations": [
            "ICLR.cc/2025/Conference/Submission9590/-/Official_Comment"
          ],
          "author": "ICLR.cc/2025/Conference/Submission9590/Authors",
          "posted": "2024-12-01",
          "cdate": 1733067308184,
          "tcdate": 1733067308184,
          "mdate": 1733067308184,
          "tmdate": 1733067308184,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "Dear Reviewer FHWC,\n\nWe sincerely appreciate the time you have taken to provide valuable feedback for our work. As we are getting closer to the end of the discussion period, could you let us know if our responses above have adequately addressed your concerns? We remain at your disposal for any further questions.\n\nSincerely, The Authors"
            }
          ]
        },
        {
          "id": "HtHZNArtEU",
          "replyTo": "VJAweuLJmz",
          "title": "Main concern remains unaddressed",
          "signatures": [
            "ICLR.cc/2025/Conference/Submission9590/Reviewer_dP9v"
          ],
          "invitations": [
            "ICLR.cc/2025/Conference/Submission9590/-/Official_Comment"
          ],
          "author": "ICLR.cc/2025/Conference/Submission9590/Reviewer_dP9v",
          "posted": "2024-11-25",
          "cdate": 1732546556169,
          "tcdate": 1732546556169,
          "mdate": 1732546556169,
          "tmdate": 1732546556169,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "I appreciate the authors' efforts in addressing my concerns, but my main point remains:\n\nThe alignment between empirical solutions and theoretical constructions is compelling. However, it is important to note that the motivation for this work stems from empirical observations. While it is possible to construct a specific theoretical setting that aligns with these empirical solutions, the theoretical results **do not provide further insight into why this gap occurs in practice** and **do not explain why or how the model transitions—or fails to transition—between these solutions**.\n\nAs the authors acknowledge, addressing this gap requires a dynamics-based analysis. Without such an analysis, the current contribution feels incomplete and does not sufficiently address the problem outlined in the abstract and introduction, which risks overselling the paper’s impact. Therefore, I will maintain my score."
            }
          ]
        },
        {
          "id": "qYVeNoATq9",
          "replyTo": "3pTzWiXWoW",
          "title": "Role of attention mechanism",
          "signatures": [
            "ICLR.cc/2025/Conference/Submission9590/Authors"
          ],
          "invitations": [
            "ICLR.cc/2025/Conference/Submission9590/-/Official_Comment"
          ],
          "author": "ICLR.cc/2025/Conference/Submission9590/Authors",
          "posted": "2024-11-22",
          "cdate": 1732282906764,
          "tcdate": 1732282906764,
          "mdate": 1732283391166,
          "tmdate": 1732283391166,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "We thank the reviewer for their strong appraisal and encouraging comments about our work. We address the individual questions below.\n\n**Role of attention mechanism:** Indeed, surprisingly, it turns out that a single-layer transformer can effectively model a first-order Markov chain without relying heavily on the attention mechanism, leveraging the skip connection instead. Note that this behavior arises naturally from the inherent structure of the transformer architecture itself and the input being first-order, not from any explicit design on our part. While the diminished reliance on attention might initially seem uninteresting, what is striking is that the model automatically learns to disregard attention during gradient-based training. Our experimental results validate this theoretical insight, as evidenced by the approximation error between the attention output $\\boldsymbol{y}_n$ and skip-connection $\\boldsymbol{x}_n$, and the underlying attention patterns visualized here: Figures 1 and 2 of https://anonymous.4open.science/r/Markov-6B43/Rebuttal/iclr-rebuttal.pdf \n\nOn the other hand, if we increase the depth of the transformer, it starts exhibiting in-context learning (ICL) capabilities when trained on Markovian inputs. Here, the attention layer plays a key role in realizing the induction-head mechanism, a cornerstone component behind ICL. The following works study this in detail: https://arxiv.org/abs/2407.17686v1, https://arxiv.org/abs/2402.14735 \n\n**Pure MLP layers:** Thank you for your question! If you're asking about training the transformer with the attention layer removed but keeping everything else, including the MLP, intact, our results suggest that the model would indeed succeed in learning the Markovian kernel. This setup simplifies the task compared to the current scenario. In the present setting, even though the attention layer is included, the model eventually learns to disregard it. Removing the attention layer outright would make it easier for the model to directly learn the first-order kernel. Figure 3 here indeed confirms this observation: https://anonymous.4open.science/r/Markov-6B43/Rebuttal/iclr-rebuttal.pdf"
            }
          ]
        },
        {
          "id": "ggnvtEfzNt",
          "replyTo": "fdFpvu1G4Z",
          "title": "Assumptions and extensions to multi-state Markov are already highlighted in the paper",
          "signatures": [
            "ICLR.cc/2025/Conference/Submission9590/Authors"
          ],
          "invitations": [
            "ICLR.cc/2025/Conference/Submission9590/-/Official_Comment"
          ],
          "author": "ICLR.cc/2025/Conference/Submission9590/Authors",
          "posted": "2024-11-21",
          "cdate": 1732228095138,
          "tcdate": 1732228095138,
          "mdate": 1732228109211,
          "tmdate": 1732228109211,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "We thank the reviewer for the encouraging feedback and insightful comments. We address the individual questions below.\n\n**Assumptions:** We would like to highlight that Section 3 in the paper already delineates the assumptions behind our current theoretical results (Theorems 1-3). In particular, they are:\n\n  - **1. Data:** We assume that the input sequence is a binary Markov chain with state transition probabilities $p$ and $q$, as illustrated in Figure 2b of the paper.\n\n- **2. Model:** We consider a single-layer transformer with single-head attention, without layer norm. For the input embedding, without loss of generality, we consider the (Uni-embedding) structure in Line 213 in the paper. The rest of the architecture is the same as the one illustrated in Figure 2a and Lines 124-131 in the paper.  For this architecture, we study both the weight-tied and non weight-tied settings in Sections 4.1 and 4.2 respectively. \n\n**Vocabulary size:** Please note that while our current theoretical results are for the binary setting, they readily generalize to the multi-state scenario as discussed in Section 4.3 in the paper. This demonstrates the generality of our results and observations.\n\n**Comparison to [1]:** The suggested work [1] on ICL for single-layer transformers differs fundamentally from our setting. While [1] examines gradient flow dynamics in a single-layer transformer, their focus is on a linear regression task, which is markedly distinct from our sequential learning task with Markovian inputs. Therefore, a direct comparison between our results and theirs is not applicable.\n\n-------------------\n**References**\n\n[1] Training Dynamics of Multi-Head Softmax Attention for In-Context Learning: Emergence, Convergence, and Optimality. COLT, 2024."
            }
          ]
        },
        {
          "id": "VJAweuLJmz",
          "replyTo": "SXdZ7V92qM",
          "title": "Loss landscape and learning dynamics",
          "signatures": [
            "ICLR.cc/2025/Conference/Submission9590/Authors"
          ],
          "invitations": [
            "ICLR.cc/2025/Conference/Submission9590/-/Official_Comment"
          ],
          "author": "ICLR.cc/2025/Conference/Submission9590/Authors",
          "posted": "2024-11-21",
          "cdate": 1732208951866,
          "tcdate": 1732208951866,
          "mdate": 1732228016555,
          "tmdate": 1732228016555,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "We thank the reviewer for the helpful feedback and insightful comments. We address the individual concerns below.\n\n**Characterizing the learning gap:** This is an excellent question. The primary motivation behind our work is to demystify the curious empirical behavior of single-layer transformers when trained on Markov chains. This is what we precisely characterize in our paper through the loss landscape results in Theorems 1-3, corroborating the empirical observations in Figure 3. This can be viewed as a static explanation of these phenomena through the loss landscape. With regards to the learning dynamics and the presence of local/global minima for $p+q \\lessgtr 1$, the following are two key points: \n\n - **(1) Existence results and what we empirically observe:** Although our theorems provide existence arguments, they align closely with empirical solutions for both $p+q > 1$ and $p+q < 1$. For $p+q > 1$, as discussed in Lines 370–405, the transformer model empirically converges to local minima that nearly replicate the theoretical construction in Theorem 2. Similarly, for $p+q < 1$, the global minima described in Theorem 1 perfectly match the empirically observed minima, as shown in Lines 264–295 and Appendix D. Together, these results confirm that our theoretical constructions rigorously characterize the solutions learned by transformers.\n\n - **(2) Learning dynamics and why we observe above phenomena:** Indeed, as noted in Line 407, understanding why the model converges to bad minima for $p+q > 1$ but not for $p+q < 1$ requires analyzing its learning dynamics. A follow-up work [1] addresses this directly and identifies the key reason behind this phenomenon. Specifically, as shown in Figure 1 of [1],  the standard Gaussian initialization around zero falls in the basin of attraction for local minima when $p+q>1$, causing the model to get stuck at these minima. Conversely, for $p+q < 1$, the same initialization falls within the basin of attraction for global minima, enabling convergence to global minima.\n\nIn other words, our results can be viewed as a static landscape picture of the curious phenomena exhibited by single-layer transformers, whereas [1] complements it through learning dynamics.\n\n**Line 363, proof sketch of Theorem 2**: Indeed, when $\\boldsymbol{e} = \\boldsymbol{a} = 0$, the model ignores input statistics entirely, yielding a constant prediction probability, as shown empirically in Figure 3c. While this holds regardless of weight-tying, Theorem 2 demonstrates that such solutions correspond to bad local minima with weight-tying, whereas they become saddle points without weight-tying (Theorem 3). This distinction arises from the impact of weight-tying on the Hessian at these critical points, as detailed in the proof of Theorem 2 (Appendix B.4).\n\n-----------------------------------------------\n**References**\n\n[1] Local to Global: Learning Dynamics and Effect of Initialization for Transformers, https://arxiv.org/abs/2406.03072"
            }
          ]
        },
        {
          "id": "CU0EZi4y05",
          "replyTo": "MiLIJBfu4b",
          "title": "Thank you!",
          "signatures": [
            "ICLR.cc/2025/Conference/Submission9590/Authors"
          ],
          "invitations": [
            "ICLR.cc/2025/Conference/Submission9590/-/Official_Comment"
          ],
          "author": "ICLR.cc/2025/Conference/Submission9590/Authors",
          "posted": "2024-11-21",
          "cdate": 1732201239833,
          "tcdate": 1732201239833,
          "mdate": 1732282923590,
          "tmdate": 1732282923590,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "comment",
              "value": "We sincerely thank the reviewer for their thoughtful evaluation and for the strong appraisal of our results and contributions. With many interesting research directions emanating along this theme, your positive feedback is a definite encouragement to continue this line of research."
            }
          ]
        },
        {
          "id": "3pTzWiXWoW",
          "replyTo": "SqZ0KY4qBD",
          "title": "Official Review",
          "signatures": [
            "ICLR.cc/2025/Conference/Submission9590/Reviewer_pFAs"
          ],
          "invitations": [
            "ICLR.cc/2025/Conference/Submission9590/-/Official_Review",
            "ICLR.cc/2025/Conference/-/Edit"
          ],
          "author": "ICLR.cc/2025/Conference/Submission9590/Reviewer_pFAs",
          "posted": "2024-11-04",
          "cdate": 1730679213154,
          "tcdate": 1730679213154,
          "mdate": 1731428862530,
          "tmdate": 1731428862530,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "summary",
              "value": "The authors study a curious case of transformers via Markov Chains, in which one-layer transformer struggles to find the global minimum in the Markov task. They further provide theoretical and empirical studies, showing that weight tying can lead to bad local minima when Markovian switching is greater than one. They also extend the results to multi-state Markov Chains. Experiments in multi-layer transformers further show that they can reach the global minimum, which is an intriguing future direction."
            },
            {
              "label": "soundness",
              "value": 4
            },
            {
              "label": "presentation",
              "value": 4
            },
            {
              "label": "contribution",
              "value": 3
            },
            {
              "label": "strengths",
              "value": "1. The problem setup is interesting and concise.\n2. The presentation is clear. \n3. The analysis is solid, containing both theory and extensive experiments."
            },
            {
              "label": "weaknesses",
              "value": "The attention structure is missing here. Specifically, the Markov chain requires no attention structure, nor does theoretical analysis include the attention layer. It is more like \"MLPs with Markov\" instead of \"attention with Markov\"."
            },
            {
              "label": "questions",
              "value": "1. Can authors comment on the role of attention layers in the paper?\n2. Can authors present the attention patterns of the transformers trained the Markov tasks?\n3. If time permits, can authors train pure MLP layers on the Markov task?"
            },
            {
              "label": "flag_for_ethics_review",
              "value": [
                "No ethics review needed."
              ]
            },
            {
              "label": "rating",
              "value": 8
            },
            {
              "label": "confidence",
              "value": 4
            },
            {
              "label": "code_of_conduct",
              "value": "Yes"
            }
          ]
        },
        {
          "id": "MiLIJBfu4b",
          "replyTo": "SqZ0KY4qBD",
          "title": "Official Review",
          "signatures": [
            "ICLR.cc/2025/Conference/Submission9590/Reviewer_rH7j"
          ],
          "invitations": [
            "ICLR.cc/2025/Conference/Submission9590/-/Official_Review",
            "ICLR.cc/2025/Conference/-/Edit"
          ],
          "author": "ICLR.cc/2025/Conference/Submission9590/Reviewer_rH7j",
          "posted": "2024-11-03",
          "cdate": 1730617949738,
          "tcdate": 1730617949738,
          "mdate": 1731428862515,
          "tmdate": 1731428862515,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "summary",
              "value": "This paper establishes a general and novel framework for the theoretical and empirical study of the attention mechanism on Markov data. They theoretically show that for one layer of Transformers, if the data comes from a Markov chain with binary states and transition probability given by P = (1-p, p \\\\ q, 1-q), the global minima of the next-token cross-entropy loss can recover the optimal risk. They theoretically show that there exist bad local minima with weight tying if p+q > 1, and without weight tying, local minima become saddle point. Empirically, they validate the theory and show those saddle point can be avoided if without weight tying. They also present experimental results on multi-state Markov chain and mention some open problems about deep Transformers.\n\nI really like this paper. I think the framework is novel, interesting, and worth investigating. The theoretical and empirical results are solid, and the presentation is particularly clear. Although this is very initial research, they propose some future directions about why single-layer Transformers can sometimes be trapped in bad local minima when trained on the Markov data, and why deep Transformers can behave well and avoid local minima or saddle point. I think we should encourage this style of theoretical research since there are too much theoretical research with complex setups and heavy math, that explains nothing at all."
            },
            {
              "label": "soundness",
              "value": 4
            },
            {
              "label": "presentation",
              "value": 4
            },
            {
              "label": "contribution",
              "value": 4
            },
            {
              "label": "strengths",
              "value": "1. The theoretical results are solid and can be validated via experiments.\n\n2. They establish a novel framework to investigate the attention mechanism on Markov data.\n\n3. The presentation is particularly clear and comfortable."
            },
            {
              "label": "weaknesses",
              "value": "Current, I do not see any big issues."
            },
            {
              "label": "questions",
              "value": "/"
            },
            {
              "label": "flag_for_ethics_review",
              "value": [
                "No ethics review needed."
              ]
            },
            {
              "label": "details_of_ethics_concerns",
              "value": "/"
            },
            {
              "label": "rating",
              "value": 10
            },
            {
              "label": "confidence",
              "value": 3
            },
            {
              "label": "code_of_conduct",
              "value": "Yes"
            }
          ]
        },
        {
          "id": "SXdZ7V92qM",
          "replyTo": "SqZ0KY4qBD",
          "title": "Official Review",
          "signatures": [
            "ICLR.cc/2025/Conference/Submission9590/Reviewer_dP9v"
          ],
          "invitations": [
            "ICLR.cc/2025/Conference/Submission9590/-/Official_Review",
            "ICLR.cc/2025/Conference/-/Edit"
          ],
          "author": "ICLR.cc/2025/Conference/Submission9590/Reviewer_dP9v",
          "posted": "2024-10-30",
          "cdate": 1730311801242,
          "tcdate": 1730311801242,
          "mdate": 1731428862356,
          "tmdate": 1731428862356,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "summary",
              "value": "This paper introduces a framework for learning a first-order Markov chain using a single-layer transformer. Within this framework, the authors characterize the network’s loss landscape, identifying the presence of both global and bad local minima."
            },
            {
              "label": "soundness",
              "value": 3
            },
            {
              "label": "presentation",
              "value": 3
            },
            {
              "label": "contribution",
              "value": 2
            },
            {
              "label": "strengths",
              "value": "1. Examining the limitations of a single-layer transformer in learning a simple Markov kernel is an intriguing aspect of this work.\n\n2. The authors characterize the roles of Markov switching probabilities and weight-tying in contributing to the presence of local optima.\n\n3. Extensive experimental results are provided to support the theoretical insights"
            },
            {
              "label": "weaknesses",
              "value": "The main limitation of this paper is that the current results may not fully address their central question: systematically characterizing the learning gap of a single-layer transformer. The authors show that a bad local minimum exists when $p+q > 1$, but they do not rule out the possibility that only global optima exist when $p+q < 1$. Given that the results are primarily existence arguments, this does not entirely support the empirical observation that the transformer converges to a bad minimum in the $p+q > 1$ regime while learning the global minimum in the $p+q < 1$ regime. This implicit bias would benefit from additional theoretical support, such as insights from learning dynamics.  Moreover, the data model is overly simplified, which raises expectations for a more rigorous analysis that fully characterizes the solution learned by transformers rather than relying on existence arguments alone."
            },
            {
              "label": "questions",
              "value": "1. See weakness.\n\n2. In the proof sketch of Theorem 2 (line 363), the authors set $\\mathbf{e} = \\mathbf{a} = 0$, which implies that for the uni-embedding (line 213), $\\mathbf{x}_n$ depends solely on the position encoding and lacks information from the state $x_n$. If I understand correctly, this setup could lead to problematic solutions for the model, as it is unable to fully utilize input information—potentially independent of the effects of weight tying. Could the authors clarify this point?"
            },
            {
              "label": "flag_for_ethics_review",
              "value": [
                "No ethics review needed."
              ]
            },
            {
              "label": "rating",
              "value": 5
            },
            {
              "label": "confidence",
              "value": 4
            },
            {
              "label": "code_of_conduct",
              "value": "Yes"
            }
          ]
        },
        {
          "id": "fdFpvu1G4Z",
          "replyTo": "SqZ0KY4qBD",
          "title": "Official Review",
          "signatures": [
            "ICLR.cc/2025/Conference/Submission9590/Reviewer_FHWC"
          ],
          "invitations": [
            "ICLR.cc/2025/Conference/Submission9590/-/Official_Review",
            "ICLR.cc/2025/Conference/-/Edit"
          ],
          "author": "ICLR.cc/2025/Conference/Submission9590/Reviewer_FHWC",
          "posted": "2024-10-24",
          "cdate": 1729737794108,
          "tcdate": 1729737794108,
          "mdate": 1733215109316,
          "tmdate": 1733215109316,
          "license": "CC BY 4.0",
          "fields": [
            {
              "label": "summary",
              "value": "This paper introduces a new framework for analyzing transformers through the lens of Markov chains, which is a novel and theoretically rich approach. This framework enhances our understanding of how transformers handle sequential data, particularly first-order Markov processes. Specifically, the theoretical characterization of the loss landscape for single-layer transformers, identifying the presence of both global minima (bigram) and bad local minima (unigram), is a good contribution. This helps explain the empirical observations and provides a solid foundation for future work."
            },
            {
              "label": "soundness",
              "value": 3
            },
            {
              "label": "presentation",
              "value": 3
            },
            {
              "label": "contribution",
              "value": 2
            },
            {
              "label": "strengths",
              "value": "+ The theoretical results are novel and informative.\n\n+ The experiments are well-designed, providing solid support of the considered insights."
            },
            {
              "label": "weaknesses",
              "value": "I found no explicit assumptions in the paper, which may imply that few assumptions are utilized in the theoretical analysis. Thus, I suggest that the authors list the assumptions that were used.\n\nThe set of words under consideration is too toyish, which is the primary concern."
            },
            {
              "label": "questions",
              "value": "Could the authors clarify the difference between the following work [1] and the proposed results?\n\n[1] Training Dynamics of Multi-Head Softmax Attention for In-Context Learning: Emergence, Convergence, and Optimality. COLT, 2024."
            },
            {
              "label": "flag_for_ethics_review",
              "value": [
                "No ethics review needed."
              ]
            },
            {
              "label": "rating",
              "value": 6
            },
            {
              "label": "confidence",
              "value": 3
            },
            {
              "label": "code_of_conduct",
              "value": "Yes"
            }
          ]
        }
      ]
    },
    "transformers-learn-shortcuts": {
      "forum": "De4FYqjFueZ",
      "asOf": "2026-08-12",
      "complete": true,
      "source": {
        "label": "Latent Knowledge Experiments · OpenReview archive",
        "url": "https://huggingface.co/datasets/latkes/ai-research-index-iclr-openreview/blob/259c5a0f1026f0ab6518819edd62ca06271fee1e/raw/iclr2023.jsonl"
      },
      "replies": [
        {
          "id": "7_XkO12h6w",
          "replyTo": "De4FYqjFueZ",
          "title": "Official Review",
          "signatures": [
            "ICLR.cc/2023/Conference/Paper4543/Reviewer_Czkt"
          ],
          "invitations": [
            "ICLR.cc/2023/Conference/Paper4543/-/Official_Review"
          ],
          "author": "ICLR.cc/2023/Conference/Paper4543/Reviewer_Czkt",
          "posted": "2022-10-22",
          "cdate": 1666418357566,
          "tcdate": 1666418357566,
          "mdate": null,
          "tmdate": 1666418357566,
          "fields": [
            {
              "label": "confidence",
              "value": "4: You are confident in your assessment, but not absolutely certain. It is unlikely, but not impossible, that you did not understand some parts of the submission or that you are unfamiliar with some pieces of related work."
            },
            {
              "label": "summary_of_the_paper",
              "value": "This paper studies the relation between Transformer depth and its ability to solve algorithmic reasoning tasks. The authors formulate reasoning processes in terms of automata, and particularly focus on the question of why and if shallow Transformers are able to simulate automata with much longer horizons. A number of results are presented of the following flavor: Transformers of depth $o(T)$ can be used to simulate automata of length T so long as the width (of e.g., the MLP blocks in the transformer) is big enough, and enough attention heads are used. The width and number of heads needed is quantified in terms of the size of the state space. The shortcuts referred to in the title of the paper refers to the fact that these results show that Transformers can learn to simulate long processes without directly learning each step of the process explicitly. "
            },
            {
              "label": "strength_and_weaknesses",
              "value": "This is a highly unusual ICLR paper. This is not to say that ICLR is an inappropriate venue for this work, since this is clearly not the case: the subject matter is of direct and high importance to the machine learning community. This work is unusual because of the breadth and depth of ideas and connections to different parts of the theoretical computer science literature, as well as very topical considerations to the ICLR community such as out-of-distribution generalization, spurious correlations, and neural algorithmic reasoning. For instance, the results presented in this paper are formulated in terms of the Transformer’s ability to simulate automata—-a now classical concept in AI (albeit being essentially conceptually the same as recurrent models). The analysis tools are also unusual, with many algebraic arguments used, and results from classical complexity theory are drawn upon. \n\nA few brief strengths:\n\n- A complete set of theoretical results, including general results for any arbitrary automata, sharper bounds for certain (solvable) automata, even sharper bounds for a particular class of automata (grid words), and lower bound results.\n- Experimental results validating a number of these findings on a number of algorithmic reasoning tasks, taking pains to use the experiments as a chance to bridge some of the inevitable gaps between the theory and practice (such as checking whether gradient-based training actually finds the shortcuts the theory identifies).\n- Taking care to at least discuss a number of questions a reader might have whilst reading this work, such as the connections to universal approximation, \n\nNo weaknesses come to mind, and I do not wish to work to artificially come up with problems. That’s not to say that the work is perfect, of course it isn’t, but I have no major concerns about the validity or significance of the results. "
            },
            {
              "label": "clarity,_quality,_novelty_and_reproducibility",
              "value": "A further sense in which this paper is unusual is in the tidy, organized, and well polished presentation, which is at a level not typically seen in ICLR submissions. The paper is highly technical, and uses a considerable number of concepts that are likely new to the majority of the machine learning community, myself included, and yet the work remains relatively approachable to the extend that I am able to take away many useful points. \n\nIn terms of reproducibility, the authors commit to open sourcing their code. This is adequate for me. \n"
            },
            {
              "label": "summary_of_the_review",
              "value": "In all, I am strongly in favor of this paper’s acceptance. I cannot pretend to have fully understood the depths of the ideas in this work - for instance I have not yet had the chance to study in detail how the attention mechanism is able to compete multiple automata steps in parallel (this is probably a good moment to make the disclaimer that I haven’t properly verified any of the sizably appendix to this paper, so all results are taken on face value). However, I have read and understand more than enough to conclude that a this paper makes a contribution that is easily sufficient to merit acceptance at ICLR. I will be interested to see if any points are raised by other reviewers that I wasn’t aware of, but I doubt anything will change my overall view. Congratulations to the authors on an immaculate piece of scholarship, I hope you continue to develop this line of work further. "
            },
            {
              "label": "correctness",
              "value": "4: All of the claims and statements are well-supported and correct."
            },
            {
              "label": "technical_novelty_and_significance",
              "value": "4: The contributions are significant, and do not exist in prior works."
            },
            {
              "label": "empirical_novelty_and_significance",
              "value": "3: The contributions are significant and somewhat new. Aspects of the contributions exist in prior work."
            },
            {
              "label": "flag_for_ethics_review",
              "value": [
                "NO."
              ]
            },
            {
              "label": "recommendation",
              "value": "8: accept, good paper"
            }
          ]
        },
        {
          "id": "vxsIZu3Q1d",
          "replyTo": "De4FYqjFueZ",
          "title": "Official Review",
          "signatures": [
            "ICLR.cc/2023/Conference/Paper4543/Reviewer_cJyA"
          ],
          "invitations": [
            "ICLR.cc/2023/Conference/Paper4543/-/Official_Review"
          ],
          "author": "ICLR.cc/2023/Conference/Paper4543/Reviewer_cJyA",
          "posted": "2022-10-24",
          "cdate": 1666643643452,
          "tcdate": 1666643643452,
          "mdate": null,
          "tmdate": 1667417569995,
          "fields": [
            {
              "label": "confidence",
              "value": "3: You are fairly confident in your assessment. It is possible that you did not understand some parts of the submission or that you are unfamiliar with some pieces of related work. Math/other details were not carefully checked."
            },
            {
              "label": "summary_of_the_paper",
              "value": "This is a theoretical work about how transformer models can perform symbolic tasks.  The class of tasks considered is semiautomata (deterministic finite state machines).  The focus is on how a shallow network can compute sequences of states of length L much greater than the network depth D.  It is shown that this is indeed possible, with D \\sim log L at worst, and for a subclass of automata, constant D.\nExperiments are done to validate these predictions and to give evidence that these networks are learnable from data.\n"
            },
            {
              "label": "strength_and_weaknesses",
              "value": "Strengths: very interesting question and approach, solidly grounded in theoretical computer science, clearly written, strong results.\n\nWeaknesses: the scope and complexity of the ideas make them hard to fully convey in a paper satisfying the length constraints, even with the supplementary material.  In particular a lengthier comparison with the related works (and those in section A.5) would be of great interest.  We hope the authors will write a longer treatment elsewhere."
            },
            {
              "label": "clarity,_quality,_novelty_and_reproducibility",
              "value": "Very clearly written and gets strong results.  The analysis makes use of deep prior results (Krohn-Rhodes theory) and thus can go far.  Possibly a breakthrough in theoretical analysis of transformers.\n\nA good computational model, much used for language processing (formal and natural), is the finite state machine (FSM or equivalently semiautomaton or deterministic Markov process).    Examples of computations naturally done by FSM's include group actions (say turning a sequence of Rubik's cube moves into the resulting sequence of face configurations) and processing regular languages (for example grouping characters into words).   Many more computations can be done with limitations.  Examples are checking properly nested parentheses with a maximum allowed nesting depth, or parsing sentences again with a limit on the parse tree depth.  There is a growing literature studying how and when transformers can learn to perform such tasks -- proposing circuits which can perform the tasks, empirically measuring the resources needed to learn the tasks, and reverse engineering the trained networks to understand their implementations.  Most of this work is referenced under \"related work\" and in section A.5.  A good part of it hypothesizes that the learned implementation is similar to a human designed circuit and looks for this structure in the trained network.  But this need not be the case and it is very interesting to have analyses based on other hypotheses or not presupposing a type of implementation.\n\nThe paper starts with the following observation.  An FSM can be implemented by a recursive neural network (RNN), which has state, in an obvious way.  However it is not as obvious how to implement a general FSM with a transformer model which does not have internal state and must compute each output as a function of the previous inputs.  A simple \"unrolling\" of the RNN leads to a circuit with depth T where T is the maximum length of an input sequence.  But transformers used in practice typically have depth 10-20, far smaller than the sequences being processed.  This is not a contradiction because attention can relate distant parts of the input, but there was no framework for understanding how this ability is actually being used.\n\nThe proposal of the paper is that one can start to understand this using Krohn-Rhodes theory, a branch of the mathematical theory of automata.  This reviewer had never heard of this theory and was not at first convinced that it was relevant, but after reading the paper finds that it makes a convincing case.  Intuitively, Krohn-Rhodes theory decomposes semiautomata into two basic units, simple group actions which are reversible, and memory units which are maximally irreversible.  The paper shows that these units and their combinations can be naturally implemented by the transformer architecture, and indeed one can see simpler (and presumably related) versions of these operations in the previous works on transformer circuits.  So this does seem to unify many previous results in a consistent framework.\n\nIn summary, this is a new and very original approach to a problem of great current interest, and which in my opinion could be developed much further.  As such it deserves to be highlighted at ICML."
            },
            {
              "label": "summary_of_the_review",
              "value": "A novel approach to understanding transformers which leads to significant results."
            },
            {
              "label": "correctness",
              "value": "4: All of the claims and statements are well-supported and correct."
            },
            {
              "label": "technical_novelty_and_significance",
              "value": "4: The contributions are significant, and do not exist in prior works."
            },
            {
              "label": "empirical_novelty_and_significance",
              "value": "4: The contributions are significant, and do not exist in prior works."
            },
            {
              "label": "flag_for_ethics_review",
              "value": [
                "NO."
              ]
            },
            {
              "label": "recommendation",
              "value": "10: strong accept, should be highlighted at the conference"
            }
          ]
        },
        {
          "id": "tpuOJ1WICz",
          "replyTo": "De4FYqjFueZ",
          "title": "Official Review",
          "signatures": [
            "ICLR.cc/2023/Conference/Paper4543/Reviewer_zU3W"
          ],
          "invitations": [
            "ICLR.cc/2023/Conference/Paper4543/-/Official_Review"
          ],
          "author": "ICLR.cc/2023/Conference/Paper4543/Reviewer_zU3W",
          "posted": "2022-10-25",
          "cdate": 1666690847015,
          "tcdate": 1666690847015,
          "mdate": null,
          "tmdate": 1666690847015,
          "fields": [
            {
              "label": "confidence",
              "value": "3: You are fairly confident in your assessment. It is possible that you did not understand some parts of the submission or that you are unfamiliar with some pieces of related work. Math/other details were not carefully checked."
            },
            {
              "label": "summary_of_the_paper",
              "value": "The paper is a contribution to the understanding the capabilities of transformers to model languages. The first part of the paper provides results on the capabilities of (shallow) transformers to simulate computations of semiautomata at length T. The second part of the paper is an experimental study on whether learning allow to find such shallow transformers"
            },
            {
              "label": "strength_and_weaknesses",
              "value": "I am not expert in Computational Theory and Complexity Theory.\n\nPros\n\n* The theoretical contribution is dense but clear\n* The theorems seem sound\n* Experimental results complement theoretical results\n\nCons\n\n* Could be published at a conference but should be submitted at a review\n* Experimental protocols should be made more precise\n* I am not so convinced by the lessons drawn from the experiments"
            },
            {
              "label": "clarity,_quality,_novelty_and_reproducibility",
              "value": "The paper is rather dense (9 pages for 60 pages with the Appendix) but it is clearly written. It should have been useful to position the study w.r.t. similar studies for LSTMs. For the theoretical part, as a non expert and because of the delay for reviewing,  I can not assert that the proofs are correct but the theorems seem sound to me. I would have liked also a discussion on the significance of simulation at length T while automata are designed as finite objects to deal with sequences of unbounded length. \n\nFor the second part of the paper, I would have liked to read more discussion with other contributions on learning automata such as the one by Bhattamishra et al. I am also always surprised that computational learning theory seems to be completely forgotten in papers along this trend of research. \n\nIt is clearly stated that the results are given by the best model but I would have liked to know how many experiments lead to good performance and how many to low performance. My main concern is about the evaluation protocol. It seems that the training set and the testing set are drawn with uniform distribution. I would have liked more on this. Indeed, when learning languages with very few positive examples such a protocol is meaningless. Also, for Dyck languages, what would be the meaning to evaluate on randomly drawn sequences of parentheses."
            },
            {
              "label": "summary_of_the_review",
              "value": "I am clearly not expert enough to give a firm assessment of the paper. I tend towards acceptance because the theoretical results seem meaningful and sound to me. I would like to have more details to assert the significance of the experimental results."
            },
            {
              "label": "correctness",
              "value": "3: Some of the paper’s claims have minor issues. A few statements are not well-supported, or require small changes to be made correct."
            },
            {
              "label": "technical_novelty_and_significance",
              "value": "3: The contributions are significant and somewhat new. Aspects of the contributions exist in prior work."
            },
            {
              "label": "empirical_novelty_and_significance",
              "value": "2: The contributions are only marginally significant or novel."
            },
            {
              "label": "flag_for_ethics_review",
              "value": [
                "NO."
              ]
            },
            {
              "label": "recommendation",
              "value": "6: marginally above the acceptance threshold"
            }
          ]
        },
        {
          "id": "6v_R-gsdnN",
          "replyTo": "tpuOJ1WICz",
          "title": "Response to Reviewer zU3W",
          "signatures": [
            "ICLR.cc/2023/Conference/Paper4543/Authors"
          ],
          "invitations": [
            "ICLR.cc/2023/Conference/Paper4543/-/Official_Comment"
          ],
          "author": "ICLR.cc/2023/Conference/Paper4543/Authors",
          "posted": "2022-11-10",
          "cdate": 1668118707392,
          "tcdate": 1668118707392,
          "mdate": 1668118707392,
          "tmdate": 1668118707392,
          "fields": [
            {
              "label": "comment",
              "value": "Thank you for the review. We appreciate your careful consideration of experimental details.\n \n**Input distribution and state coverage**. We begin by clarifying a factual misunderstanding, which seems to be a large part of the reviewer’s overall evaluation. We agree that the manuscript could have been clearer about this, and have revised accordingly.\n\n- We would first like to clarify that by “uniform distribution” in the case of Dyck languages, we mean that continuations are drawn uniformly from the set of valid tokens, not the full alphabet. In other words, we only consider sequences that are valid to the automata. For Dyck, when no closing bracket is a valid continuation, then the distribution is uniform over the open brackets. This is in accordance with [Yao et al. ‘21] (which falls under the partially-observable case). We apologize for the confusion and have updated Appendix B.1.1 to clarify this.\n- In all of the cases considered in our paper, except $(abab)^*$, this “uniform random walk” protocol can be verified to provide ample state coverage. Note that this does not in general imply coverage of shortcut features (e.g. outlier prefix sums in the parity task); indeed, one of our contributions is to uncover this mode of OOD brittleness.\n\n**Detailed comparison with prior literature**. As requested by this reviewer (as well as Reviewer cJyA), an expanded discussion:\n- While we obtain positive results on settings with the same underlying semiautomata as the negative results from Bhattamishra et al. (= [1]), there is no direct contradiction due to the following differences:\n  - Larger model: [1] considers Transformers with up to 4 layers, 4 heads and dimension up to 32, whereas we consider larger models with up to 16 layers, 8 heads, and dimension 512. We now clarify this in Appendix B.2.4.\n  - Full observations: A major difference in the experimental setup is that we supervise on the states (i.e. semiautomata, taking $|Q|$ values) whereas [1] supervises on the acceptance status (i.e. automata, taking binary values). The latter is considered partial supervision, which we discuss in Sec 5.1 and Appendix B.2.1. In B.2.1, we use one of the tasks in [1], namely $(abab)^*$.\n  - Evaluation protocol: we measure accuracy at the token level, whereas [1] measures accuracy at the sequence level. We have updated Appendix B.1.1 to clarify this difference.\n- In Appendix A.5, we have provided what we believe to be quite a comprehensive discussion of related work. The overall relation to studies involving RNNs/LSTMs is that those are the natural continuous relaxations of automata (see the discussion in Section 2.2). Our paper studies alternative relaxations, which are not at all obvious from the definitions of the state transitions, and can benefit from parallel computation.\n\n**Empirical novelty**. The reviewer also seems to be concerned with the novelty of the empirical results. Some comparisons:\n- We argue that unifying many of the results in past works is a contribution in itself.\n- We include previously unconsidered group/semigroup operations under this unified framework.\n- Similar to [1], we evaluate length generalization and have a similar conclusion that Transformers (by default) fail to generalize. However, unlike [1], we investigate a positive solution in this setting (i.e. scratchpad + recency bias). Our considerations for positional encodings are complementary to the results in [1].\n- We further evaluate incomplete/indirect supervision and OOD generalization under the same length.\n- We provide results on mechanistic interpretability, such as the boundary detector for gridworld and the relation to counts for parity.\n\n**Training instability**. Indeed, it was our goal to characterize some of the optimization challenges and obstructions towards learning “shortcuts” in neural algorithmic reasoning pipelines.\n- Closest to the reviewer’s suggestion, to quantify the random-seed-dependent variance, we supplemented the best-run accuracies with the **median** performance in Table 2 (Appendix B). We have added a pointer in the main text.\n- We find that the median is much lower than the max, which shows training instability (see Appendix B for more details). Addressing such instability issues is outside the scope of this work (mentioned in Section 4) but is an interesting future direction.\n\n**Significance of considering simulation at length $T$**. We didn’t completely understand this question and will answer it to the best of our ability. Our work focuses on automata precisely because of their ability to concisely represent unbounded-length sequences. We are interested in understanding how (and how efficiently) **non-recurrent** models can represent recurrent concepts. For these questions to be well posed, the size of the non-recurrent model must grow with $T$; our finding is that the **depth** only needs to grow modestly with $T$, and sometimes not at all."
            }
          ]
        },
        {
          "id": "unvjpCBreC",
          "replyTo": "vxsIZu3Q1d",
          "title": "Response to Reviewer cJyA",
          "signatures": [
            "ICLR.cc/2023/Conference/Paper4543/Authors"
          ],
          "invitations": [
            "ICLR.cc/2023/Conference/Paper4543/-/Official_Comment"
          ],
          "author": "ICLR.cc/2023/Conference/Paper4543/Authors",
          "posted": "2022-11-10",
          "cdate": 1668118894459,
          "tcdate": 1668118894459,
          "mdate": 1668118894459,
          "tmdate": 1668118894459,
          "fields": [
            {
              "label": "comment",
              "value": "We are grateful for the enthusiastic feedback. \n\nSpace constraints were certainly hard to navigate for this manuscript. We are curious for which lines of related work the reviewer would like to see an expanded discussion. We would be happy to include more detailed technical comparisons. \n\nWe agree that there is much more work to be done, in terms of exploring the implications for reverse engineering the implementations learned by deep learning. One comment is that our work can be viewed as quantifying an obstruction towards interpretability: even in this very general class of dynamics defined by state transitions, there are always solutions in which the activations do not correspond to states. In general, a trained model could contain a mixture of the different solutions (state emulation; memorization; function composition; holonomy decomposition) discussed in this paper, so interpreting such a model would necessitate disentangling this mixture."
            }
          ]
        },
        {
          "id": "vaTptp3HR21",
          "replyTo": "7_XkO12h6w",
          "title": "Response to Reviewer Czkt",
          "signatures": [
            "ICLR.cc/2023/Conference/Paper4543/Authors"
          ],
          "invitations": [
            "ICLR.cc/2023/Conference/Paper4543/-/Official_Comment"
          ],
          "author": "ICLR.cc/2023/Conference/Paper4543/Authors",
          "posted": "2022-11-10",
          "cdate": 1668119001568,
          "tcdate": 1668119001568,
          "mdate": 1668119001568,
          "tmdate": 1668119001568,
          "fields": [
            {
              "label": "comment",
              "value": "Thank you for the encouraging feedback. We were also surprised by how naturally these unusual mathematical tools showed up while pursuing these questions about Transformers.\n\nRegarding intuitions as to how attention can compute multiple steps in parallel: perhaps it would be helpful to point out informally that the crux of our paper is captured by the construction for “reversible car” example (see beginning of the proof of Lemma 9). Commutative operations can clearly be “summarized” in 1 layer via counting (implemented using uniform attention). This semidirect product construction shows how circuits for commutative operations can be glued together hierarchically to simulate certain **non-commutative** operations. And Krohn-Rhodes theory says that to handle non-invertible transformations, we only need one additional capability: sparse selection (which is easily implemented by attention).\n"
            }
          ]
        },
        {
          "id": "WG9Afy6AdoS",
          "replyTo": "De4FYqjFueZ",
          "title": "Revision to manuscript (post-reviews)",
          "signatures": [
            "ICLR.cc/2023/Conference/Paper4543/Authors"
          ],
          "invitations": [
            "ICLR.cc/2023/Conference/Paper4543/-/Official_Comment"
          ],
          "author": "ICLR.cc/2023/Conference/Paper4543/Authors",
          "posted": "2022-11-10",
          "cdate": 1668119107650,
          "tcdate": 1668119107650,
          "mdate": 1668119107650,
          "tmdate": 1668119107650,
          "fields": [
            {
              "label": "comment",
              "value": "We thank all reviewers for their thoughtful comments and encouraging feedback. We have uploaded a revised copy of the manuscript, with the following changes:\n- Numerous clarity improvements, especially in the appendix.\n- A few more related works that came to our attention after the submission deadline.\n- More discussion on [Bhattamishra et al. ‘20] (and a direct experimental comparison, matching their sequence-level accuracy evaluation protocol), to address the concerns of Reviewer zU3W.\n- We have added some more refined experiments to the empirical section. "
            }
          ]
        },
        {
          "id": "Vo62i8c0r_",
          "replyTo": "De4FYqjFueZ",
          "title": "Paper Decision",
          "signatures": [
            "ICLR.cc/2023/Conference/Program_Chairs"
          ],
          "invitations": [
            "ICLR.cc/2023/Conference/Paper4543/-/Decision"
          ],
          "author": "ICLR.cc/2023/Conference/Program_Chairs",
          "posted": "2023-01-20",
          "cdate": 1674241766760,
          "tcdate": 1674241766760,
          "mdate": null,
          "tmdate": 1674241766760,
          "fields": [
            {
              "label": "decision",
              "value": "Accept: notable-top-5%"
            },
            {
              "label": "metareview:_summary,_strengths_and_weaknesses",
              "value": "In this work authors try to address the problem of understanding both theoretically and empirically what reasoning tasks transformers can learn. They investigate this by simulating semiautomata with transformers of a certain depth.\n\nAll reviewers agree that this is a high-quality paper, that tackles an important question and frames it with rigor and soundness. Reviewers also praised the techniques used in the proofs and highlighting how this can inspire following theoretical investigations on transformers. Reviewers also highlighted that the appendix is quite daunting and suggested that this work (or its extension) can definitely find home in a journal.\nI believe the contribution is still worth a conference publication.\n\nDuring the reviewing phase some minor concerns over presentation and experimental details were raised. Authors were quick and precise into addressing them and revising the paper.\n\nThe paper is accepted."
            },
            {
              "label": "justification_for_why_not_higher_score",
              "value": "I am a bit uncertain on this. On the one hand, the paper is quite solid, on the other its scope can be of interest to a restricted number of people and the appendix is quite daunting. As one reviewer suggested, this work can be better suited in a journal.\nAfter checking with the SAC, we agreed that the interest and potential impact of the work can be worthy a oral. \n"
            },
            {
              "label": "justification_for_why_not_lower_score",
              "value": "A poster might be good, but authors deserve to communicate the results to a broader audience. "
            },
            {
              "label": "summary_of_AC-reviewer_meeting",
              "value": "N/A"
            },
            {
              "label": "note_from_PC",
              "value": "if the above contains the word \"oral\" or \"spotlight\" please see: \"oral\" presentation means -> notable-top-5% and \"spotlight\" means -> notable-top-25%. As stated in our emails, we are disassociating presentation type from AC recommendations"
            }
          ]
        }
      ]
    },
    "regular-constrained-crfs": {
      "forum": "jbrgwbv8nD",
      "asOf": "2026-08-12",
      "complete": true,
      "source": {
        "label": "Latent Knowledge Experiments · OpenReview archive",
        "url": "https://huggingface.co/datasets/latkes/ai-research-index-iclr-openreview/blob/82be47d9e1426e00830b28a76d30d417462f3ca9/raw/iclr2022.jsonl"
      },
      "replies": [
        {
          "id": "p6_UBWIXTon",
          "replyTo": "jbrgwbv8nD",
          "title": "Official Review",
          "signatures": [
            "ICLR.cc/2022/Conference/Paper1498/Reviewer_qQNs"
          ],
          "invitations": [
            "ICLR.cc/2022/Conference/Paper1498/-/Official_Review"
          ],
          "author": "ICLR.cc/2022/Conference/Paper1498/Reviewer_qQNs",
          "posted": "2021-10-29",
          "cdate": 1635469253964,
          "tcdate": 1635469253964,
          "mdate": null,
          "tmdate": 1638162778148,
          "fields": [
            {
              "label": "summary_of_the_paper",
              "value": "This paper claims to propose a generalization version of CRF, regular-constrained CRF (RegCCRF). Compared with traditional CRF, it can not only model local interdependencies but also incorporate non-local constraints for the model. Specifically, by specifying the space of possible output structures as a regular language, assigns zero probability to all label sequences not in language to achieve the goal.\nThe paper spent a lot of space analyzing the difference between the proposed RegCCRF and constrained decoding, Markov relaxations methods, and finite-state transducers, and gave two settings: constrained training and constrained decoding. But as far as the actual implementation is concerned, only the introduction of a new tag-wise CRF, combined with the traditional label-wise CRF, is not much novel. In addition, the experimental part is seriously lacking, and there is no adequate experimental comparison and ablation study of the proposed method."
            },
            {
              "label": "main_review",
              "value": "Strength:\n\n1. Consider the problem of external constraints in the CRF model and propose a solution to address the nonlocal dependency issue.\n\n2. Give a detailed mathematical description and proof of the proposed method.\n\nWeakness:\n\n1. The author mentioned that RegCCRF can incorporate their constraints during training, while related models only enforce constraints during decoding, but no matter in theory, I can't see what gains can be brought to the model by using constraints during training (in the current version). Because maximum likelihood estimation is used on the golden data during training, the labels will strictly follow the constraints, the constraints cannot bring any redundant information, so I don't see any advantages for supervised training under general data situations. On the contrary, I think it may be useful for training in unsupervised situations, but it has not been studied.\n\n2. The article claims that constrained training is substantially better than constrained decoding in practice, but unfortunately from the actual results in Table 2, it is obviously not in line with this point. The difference between the two is 0.31. Because the SRL test set is not large, this result is far from significant.\n\n3. For RegCCRF, what about the training efficiency and decoding efficiency, and how does it perform compared to traditional CRF? None of these questions have been answered in this article, so this obviously cannot make RegCCRF a replacement for traditional CRF.\n\n4. The paper mentioned a lot of related work, but no comparisons were made in the experiment, such as Semi-Markov CRF, Skip-chain CRF, and constrained decoding (constrained beam search), which makes the performance of RegCCRF difficult to discuss.\n\n5. Since the added tag-wise CRF can be viewed as a particularly well-behaved special case of FST weight learning for an appropriately chosen transducer architecture and parameterization, a baseline that needs to be compared is to directly use an RNN network to simulate FST, its speed is obviously faster and can be trained.\n\n6. The results reported by the article on the SRL are only an improvement from the baseline, which is not significant compared to the traditional CRF model, and the results have not reached SOTA.\n\n\n=======\nI have read the response and it has addressed parts of my concerns, so I raised my score.\n"
            },
            {
              "label": "summary_of_the_review",
              "value": "Although the discussion is very interesting, the current version of the experiment did not meet the requirements for publication, and many parts of the method were not properly studied."
            },
            {
              "label": "correctness",
              "value": "2: Several of the paper’s claims are incorrect or not well-supported."
            },
            {
              "label": "technical_novelty_and_significance",
              "value": "2: The contributions are only marginally significant or novel."
            },
            {
              "label": "empirical_novelty_and_significance",
              "value": "2: The contributions are only marginally significant or novel."
            },
            {
              "label": "flag_for_ethics_review",
              "value": [
                "NO."
              ]
            },
            {
              "label": "recommendation",
              "value": "5: marginally below the acceptance threshold"
            },
            {
              "label": "confidence",
              "value": "4: You are confident in your assessment, but not absolutely certain. It is unlikely, but not impossible, that you did not understand some parts of the submission or that you are unfamiliar with some pieces of related work."
            }
          ]
        },
        {
          "id": "pnRBxY2lmV",
          "replyTo": "jbrgwbv8nD",
          "title": "Official Review",
          "signatures": [
            "ICLR.cc/2022/Conference/Paper1498/Reviewer_ephA"
          ],
          "invitations": [
            "ICLR.cc/2022/Conference/Paper1498/-/Official_Review"
          ],
          "author": "ICLR.cc/2022/Conference/Paper1498/Reviewer_ephA",
          "posted": "2021-11-01",
          "cdate": 1635804160732,
          "tcdate": 1635804160732,
          "mdate": null,
          "tmdate": 1635804160732,
          "fields": [
            {
              "label": "summary_of_the_paper",
              "value": "This paper describes a transformation to add a hard regular language constraint to the output space of a linear chain CRF. Given a Non-deterministic Finite State Automaton (NFA) describing the CRF’s output space, their method maps the edges in that machine to a new CRF tag set, and wraps the potential function from the original CRF in a function that is aware of the compatibility of adjacent tags based on the edges they represent. They prove some basic properties about this transformation, and discuss its relation to learning weights in arbitrary FSTs. Finally, they provide experiments showing the technique’s application to synthetic data, as well as semantic role labeling, which has natural constraints such as uniqueness of core roles. They are able to show small but significant improvements over both an unconstrained ablation and the state-of-the-art on this dataset."
            },
            {
              "label": "main_review",
              "value": "On novelty:\n\nI think if you asked any CRF practitioner to incorporate non-local hard constraints into a CRF, their first reaction would be to say, “I can hack it into the tag set.” And then they would have to hack the transition and emission feature functions to ignore the new information in the expanded tags to avoid parameter blow-up, and then the transition potential function to enforce the constraint. (I have done this.) They would eventually wind up with a one-off solution that looks very much like what the transformation described here would have handed them. Now the engineer is given another problem: to design a finite-state machine describing the output language, and to make it have as few edges as possible. I would argue that this is a step forward, and a worthwhile ML contribution.\n\nStrengths:\n- This is a useful addition to the CRF toolbox; it is a nice, clean formalism for adding regular language constraints, and by making the connection explicitly to regular languages and NFAs, it opens up the possibility of fruitful cross-pollination with formal language research.\n- The paper is well-written and very easy to follow.\n- The authors get out ahead of the inevitable question of the utility of their work in the face of more general work on learning weights for FSTs. I think Section 4.3 is strong, and gives a good argument why this contribution has value in the face of previous work.\nThe authors took the time to show that the technique helps even in the context of a state-of-the-art model.\n\nWeaknesses:\n- CRF’s quadratic dependence on tag set size, and the mapping from NFA edges to tags means that for many constraint sets, this solution will be infeasible.\n- In general, I found 4.2 on tag-set minimization a little hard to follow. The advice amounts to, “minimize manually, and apply NFA minimization where applicable.” I think an example of an organic application of NFA minimization (plus a citation to the algorithm the authors have in mind!) would go a long way toward improving it.\n- I didn’t find the proofs in Section 5 particularly compelling - they were easy to follow, but they extend almost trivially from definitions. In particular, the impact of training with constraints seems to (1) assume perfect minimization of the training objective and (2) ignore generalization error entirely. However, the synthetic data experiments do a good job compensating for this.\n- The real-world experiment is not particularly convincing - it’s very good that the authors report statistical significance because the deltas in performance look very very small. I also think that it’s good that they attribute much of their strong performance to RoBERTa.\n  - I think it would be informative to include the number constraint failures in the unconstrained model.\n  - It would also be informative to include an unconstrained model that has the same computational concessions as the constrained model (removal of rare labels).\n"
            },
            {
              "label": "summary_of_the_review",
              "value": "This paper formalizes and systematizes how to incorporate regular language constraints into CRF training and inference. This simplifies the incorporation of constraints, and makes it clear when they will become computationally infeasible. It also provides exciting hooks into formal language theory for future contributions. The experiments are not super-exciting, nor are the proofs, but the framework is a nice addition to CRFs overall."
            },
            {
              "label": "correctness",
              "value": "4: All of the claims and statements are well-supported and correct."
            },
            {
              "label": "technical_novelty_and_significance",
              "value": "3: The contributions are significant and somewhat new. Aspects of the contributions exist in prior work."
            },
            {
              "label": "empirical_novelty_and_significance",
              "value": "3: The contributions are significant and somewhat new. Aspects of the contributions exist in prior work."
            },
            {
              "label": "flag_for_ethics_review",
              "value": [
                "NO."
              ]
            },
            {
              "label": "details_of_ethics_concerns",
              "value": "None."
            },
            {
              "label": "recommendation",
              "value": "8: accept, good paper"
            },
            {
              "label": "confidence",
              "value": "4: You are confident in your assessment, but not absolutely certain. It is unlikely, but not impossible, that you did not understand some parts of the submission or that you are unfamiliar with some pieces of related work."
            }
          ]
        },
        {
          "id": "jdylFr9eX_",
          "replyTo": "jbrgwbv8nD",
          "title": "Official Review",
          "signatures": [
            "ICLR.cc/2022/Conference/Paper1498/Reviewer_82Jb"
          ],
          "invitations": [
            "ICLR.cc/2022/Conference/Paper1498/-/Official_Review"
          ],
          "author": "ICLR.cc/2022/Conference/Paper1498/Reviewer_82Jb",
          "posted": "2021-11-02",
          "cdate": 1635869483248,
          "tcdate": 1635869483248,
          "mdate": null,
          "tmdate": 1635869483248,
          "fields": [
            {
              "label": "summary_of_the_paper",
              "value": "This paper describes CRFs that are constrained to generate tag sequences that belong to a given regular language (RegCCRF). This is useful, for example, in BIO tagging where tag sequences must be of the form O*(BI*O*)*. Since CRFs do not have hidden state, the constraint makes them more powerful. On the other hand, the claimed advantage of RegCCRFs over general finite transducers are (1) guarantee that the partition function converges, (2) finding the best path is the same as finding the best string, (3) the loss function is convex.\n"
            },
            {
              "label": "main_review",
              "value": "I liked this paper, but it took me a little while to overcome my initial hesitations about why one would want to do this. First, the application to BIO tagging is a good one, and it would help your presentation enormously to mention this application in the introduction. Second, readers may differ depending on their background, but I was initially confused about why one wouldn't want to just use finite transducers. This is explained adequately in Section 4.3, but I feel it is a little late. Perhaps the explanation can be left where it is, but summarized in the introduction.\n\nI think the theorems in Section 5 are pretty intuitive, and if you are need of space, you could relegate the proof of Theorem 1 to an appendix. In Section 6, the experiments are interesting, but couldn't you go further and prove formally that a CRF is incapable of generating these particular string relations?\n\n- I think there is a typo in the statement of Theorem 2; the two sides of the inequality are the same.\n\nThe method improves performance on semantic role labeling, but the improvements due to the proposed method (as opposed to using RoBERTa) are not dramatic. Nevertheless, they produce apparently the new SOTA on this task.\n\n- On page 8, I'd like to see a clearer explanation of how the constraint language is constructed. There are a lot of magic numbers here that would benefit from explanation, and I certainly wouldn't be able to replicate the results from this explanation.\n\nIt had been claimed in Section 4.3 that direct comparison between the proposed method and neural-weighted finite transducers is possible. Maybe you meant direct theoretical comparison, but I definitely would have liked to see an experimental comparison between the two. The advantages claimed in Section 4.3 are legitimate, but I am not sure how much difference they make in practice.\n"
            },
            {
              "label": "summary_of_the_review",
              "value": "I like this paper and just think it needs some improved motivation in the introduction. An experimental comparison against neural-weighted finite transducers would strengthen the paper a lot by justifying the claims in Section 4.3.\n\n"
            },
            {
              "label": "correctness",
              "value": "3: Some of the paper’s claims have minor issues. A few statements are not well-supported, or require small changes to be made correct."
            },
            {
              "label": "technical_novelty_and_significance",
              "value": "3: The contributions are significant and somewhat new. Aspects of the contributions exist in prior work."
            },
            {
              "label": "empirical_novelty_and_significance",
              "value": "3: The contributions are significant and somewhat new. Aspects of the contributions exist in prior work."
            },
            {
              "label": "flag_for_ethics_review",
              "value": [
                "NO."
              ]
            },
            {
              "label": "recommendation",
              "value": "6: marginally above the acceptance threshold"
            },
            {
              "label": "confidence",
              "value": "4: You are confident in your assessment, but not absolutely certain. It is unlikely, but not impossible, that you did not understand some parts of the submission or that you are unfamiliar with some pieces of related work."
            }
          ]
        },
        {
          "id": "Z6qXdnCIv3G",
          "replyTo": "jbrgwbv8nD",
          "title": "Official Review",
          "signatures": [
            "ICLR.cc/2022/Conference/Paper1498/Reviewer_1EHx"
          ],
          "invitations": [
            "ICLR.cc/2022/Conference/Paper1498/-/Official_Review"
          ],
          "author": "ICLR.cc/2022/Conference/Paper1498/Reviewer_1EHx",
          "posted": "2021-11-02",
          "cdate": 1635887155364,
          "tcdate": 1635887155364,
          "mdate": null,
          "tmdate": 1635887155364,
          "fields": [
            {
              "label": "summary_of_the_paper",
              "value": "The paper proposes a modification over linear chain CRF models such that the output space of the model is constrained to be in a regular language. Linear Chain CRFs use Markov assumption where a given output only directly depends on its immediate neighbours which restricts the influence of distant ones. The assumption makes training tractable for the model but restricts its expressive power which could inhibit the performance on longer sequences. Some approaches have been previously proposed to relax the assumption but the authors claim they have certain drawbacks in terms of performance and expressive power. \n \nThe authors propose a new way to relax the Markov assumptions by constraining the output of a CRF to be in a regular language. They describe a simple way to construct such a constrained CRF when given an NFA by setting certain transition and emission probabilities to 0. They then discuss ways to make the algorithm more efficient by making use of equivalences classes and heuristics to minimize NFAs to minimize the size of tag sets. The authors also discuss the relationship between the constrained CRF model and weighted FSTs, and point certain distinctions in favour of the constrained CRF model.  \n\nSome previous constrained variants of CRFs are trained in the same way as standard CRFs, and then the constraints are enforced during decoding by setting certain output probabilities to 0. Unlike those approaches, the proposed approach could be trained and then used in a constrained manner. Training in a constrained fashion will directly minimize the NLL against the data distribution and achieve a better error, given output y \\in regular language L.  \n\nThe authors conduct two synthetic experiments to showcase that their model with constrained training is able to better capture non-local dependencies and data distributions compared to a model with constrained decoding. Additionally, they show slight improvements on a semantic role labeling task compared to baseline CRF models. "
            },
            {
              "label": "main_review",
              "value": "I think the paper proposes a clever approach to deal with an interesting problem. The approach and constructions are simple and natural. The results in their few experiments also support the effectiveness of the approach. I was curious to see if they applied their method to a larger problem and if the approaches to optimize the computational costs made a significant difference.  \n\nThey have an interesting discussion on the relationship between their approach and WFSTs. I understand that in contrast to WFSTs, this approach does not suffer from the issue of paths with unbounded lengths. But does it not arise from the need to induce a regular language before applying the approach which itself could be hard in some cases.  \n\nThe paper is very well written and the arguments are very clearly presented. I appreciate the extra effort put in by the authors for the reproducibility and accessibility of their implementation.  \n\nI think authors could have explored more synthetic languages to solidify their claims. The synthetic experiments were on two very simple languages. I think a more systematic exploration even within the hierarchy of regular languages to test the limits of the approach would have been more insightful.  \n\nThe improvement in the SRL task also seems to be incremental and the need to induce regular language for various practical structured prediction tasks could be difficult in certain cases.  "
            },
            {
              "label": "summary_of_the_review",
              "value": "In summary, it seems like a good paper, with a simple and clever idea to improve a fundamental model in structured prediction. The arguments are made very clearly while presenting the idea but the paper lacks enough empirical evidence to back up the efficacy of the proposed idea.  "
            },
            {
              "label": "correctness",
              "value": "4: All of the claims and statements are well-supported and correct."
            },
            {
              "label": "technical_novelty_and_significance",
              "value": "3: The contributions are significant and somewhat new. Aspects of the contributions exist in prior work."
            },
            {
              "label": "empirical_novelty_and_significance",
              "value": "2: The contributions are only marginally significant or novel."
            },
            {
              "label": "flag_for_ethics_review",
              "value": [
                "NO."
              ]
            },
            {
              "label": "recommendation",
              "value": "6: marginally above the acceptance threshold"
            },
            {
              "label": "confidence",
              "value": "4: You are confident in your assessment, but not absolutely certain. It is unlikely, but not impossible, that you did not understand some parts of the submission or that you are unfamiliar with some pieces of related work."
            }
          ]
        },
        {
          "id": "s6Tb8oeNVpi",
          "replyTo": "p6_UBWIXTon",
          "title": "Response to Reviewer qQNs (part 1)",
          "signatures": [
            "ICLR.cc/2022/Conference/Paper1498/Authors"
          ],
          "invitations": [
            "ICLR.cc/2022/Conference/Paper1498/-/Official_Comment"
          ],
          "author": "ICLR.cc/2022/Conference/Paper1498/Authors",
          "posted": "2021-11-11",
          "cdate": 1636640934367,
          "tcdate": 1636640934367,
          "mdate": 1636640934367,
          "tmdate": 1636640934367,
          "fields": [
            {
              "label": "comment",
              "value": "Thank you for your comments. We disagree with your assessment, and\nfeel you may have missed some points of our paper.  We hope\nthat we can clarify these points.\n\n>The author mentioned that RegCCRF can incorporate their constraints during training, while related models only enforce constraints during decoding, but no matter in theory, I can't see what gains can be brought to the model by using constraints during training (in the current version). Because maximum likelihood estimation is used on the golden data during training, the labels will strictly follow the constraints, the constraints cannot bring any redundant information, so I don't see any advantages for supervised training under general data situations. On the contrary, I think it may be useful for training in unsupervised situations, but it has not been studied.\n\nWe have demonstrated the advantages of training with constraints quite thoroughly, with a mathematical\nproof, demonstrations with synthetic data, and empirical results\nwith significance tests. One way of conceptualizing this phenomenon\nis as follows: when a CRF is trained unconstrained on data which\nfollows nonlocal constraints, the CRF will nonetheless use some\nmodel capacity to try to approximate these constraints in its output\ndistribution, and this leaves less model capacity to learn other\nstatistical properties of the data. When the model is trained with\nconstraints, the CRF does not need to use any model capacity to\naccount for these constraints, and can therefore utilize the\nentirety of its capacity for capturing other statistical properties.\n\n>The article claims that constrained training is substantially better than constrained decoding in practice, but unfortunately from the actual results in Table 2, it is obviously not in line with this point. The difference between the two is 0.31. Because the SRL test set is not large, this result is far from significant.\n\nWhile the numerical differences between our models' F1 scores are modest, the\nimprovements seen in the constrained training regime versus the other\nmodels are nonetheless statistically significant. As we note on page\n9, we train and evaluate each architecture five times, and use a\ntwo-tailed permutation test to measure the statistical significance\nof our model comparisons. We find that the constrained training\nregime outperforms the plain CRF at a significance level of\n$p=0.0186$ and that it outperforms the constrained decoding regime\nat a significance level of $p=0.0038$. We will update the submission\nto report these significance tests more prominently.\n\n>For RegCCRF, what about the training efficiency and decoding efficiency, and how does it perform compared to traditional CRF? None of these questions have been answered in this article, so this obviously cannot make RegCCRF a replacement for traditional CRF.\n\nYou raise a good point in that these questions could be more thoroughly addressed. We do report average training time for all\nmodels for the SRL task in Appendix A.3: The CRF took an average of\n24 hours to train, the RegCCRF with constrained decoding took an\naverage of 23 hours to train, and the RegCCRF with constrained\ntraining took an average of 88 hours, all on identical hardware.\nWe do not currently report inference time, but we will do so in the\nfinal version of this paper. The constrained training and\nconstrained decoding settings have identical inference procedures,\nand take an average of 18 minutes and 55 seconds to perform inference\nfor the Ontonotes 2012 evaluation partition.  The CRF model is\nsubstantially faster, taking an average of 55 seconds. We will\nupdate our submission to include a more detailed discussion of these performance\ntradeoffs in the main body.\n\n>The paper mentioned a lot of related work, but no comparisons were made in the experiment, such as Semi-Markov CRF, Skip-chain CRF, and constrained decoding (constrained beam search), which makes the performance of RegCCRF difficult to discuss.\n\nWe actually do make direct comparisons to related work incorporating constrained decoding, --\nOuchi et al. (2018) use greedy search to incorporate constraints\nduring decoding, Li et al. (2019) use a dynamic-programming-based\ndecoder to enforce constraints at decoding time, and He et al.\n(2017) used constrained $A^*$ decoding. None of the results we compare\nto use beam search during decoding, as the ubiquity of CRF-based\nmodels for this task makes $A^*$-style exact search a more appealing alternative. As we discuss in the\nrelated work section, skip-chain CRFs and semi-Markov CRFs are more\nsuitable in settings where long-distance dependencies are not known\na priori and must be learned by models, while RegCCRFs are\napplicable in settings with known constraints -- this makes a direct\ncomparison of these models difficult."
            }
          ]
        },
        {
          "id": "Mm-0cbr2fWp",
          "replyTo": "s6Tb8oeNVpi",
          "title": "Response to Reviewer qQNs (part 2)",
          "signatures": [
            "ICLR.cc/2022/Conference/Paper1498/Authors"
          ],
          "invitations": [
            "ICLR.cc/2022/Conference/Paper1498/-/Official_Comment"
          ],
          "author": "ICLR.cc/2022/Conference/Paper1498/Authors",
          "posted": "2021-11-11",
          "cdate": 1636642024995,
          "tcdate": 1636642024995,
          "mdate": 1636642024995,
          "tmdate": 1636642024995,
          "fields": [
            {
              "label": "comment",
              "value": ">Since the added tag-wise CRF can be viewed as a particularly well-behaved special case of FST weight learning for an appropriately chosen transducer architecture and parameterization, a baseline that needs to be compared is to directly use an RNN network to simulate FST, its speed is obviously faster and can be trained.\n\nCould you please clarify this point, particularly with regards to simulating an FST with an RNN? If you mean to suggest that we should have compared against a more typical neural-weighted FST, we address this in our response to reviewer 82Jb -- we did not identify a particular model setup that would make a reasonable baseline.\n\n>The results reported by the article on the SRL are only an improvement from the baseline, which is not significant compared to the traditional CRF model, and the results have not reached SOTA.\n\nAt the time of submission, our results exceeded the best claimed results on the Ontonotes\n2012 SRL task.  After the submission deadline for this conference, a preprint (Zhang et al. 2021)\nwas posted to arXiv.org which claims better results on the same dataset -- should this preprint be accepted\nat a peer-reviewed venue before the camera-ready deadline, we will update our wording accordingly.\nRegardless, we don't see SOTA results on Ontonotes 2012 to be a central contribution of this paper,\nso much as part of our empirical validation of our theoretical contributions.\nAs we have already discussed, our model's improvement over a CRF baseline\nis in fact statistically significant at a $p<.05$ level."
            }
          ]
        },
        {
          "id": "jgkQ1b63eju",
          "replyTo": "jdylFr9eX_",
          "title": "Response to Reviewer 82Jb",
          "signatures": [
            "ICLR.cc/2022/Conference/Paper1498/Authors"
          ],
          "invitations": [
            "ICLR.cc/2022/Conference/Paper1498/-/Official_Comment"
          ],
          "author": "ICLR.cc/2022/Conference/Paper1498/Authors",
          "posted": "2021-11-11",
          "cdate": 1636643343125,
          "tcdate": 1636643343125,
          "mdate": 1636643343125,
          "tmdate": 1636643343125,
          "fields": [
            {
              "label": "comment",
              "value": "Thank you for your helpful feedback.  We will take your suggestions\ninto account in order to better motivate our introduction.\n\n>In Section 6, the experiments are interesting, but couldn't you go further and prove formally that a CRF is incapable of generating these particular string relations?\n\nThanks for the suggestion! This proof is actually quite straightforward -- for any character pair, a CRF's marginals\nmust be independent when conditioned on an intervening character (Markov Property),\nand we construct our distributions explicitly to break this\nindependence assumption.  We will update the text to state this\nclearly.\n\n>I think there is a typo in the statement of Theorem 2; the two sides of the inequality are the same.\n\nYou are correct about the typo in Theorem 2 -- the left side should\nof course be parameterized by $\\theta_u$. We have will correct this shortly.\n\n>On page 8, I'd like to see a clearer explanation of how the constraint language is constructed. There are a lot of magic numbers here that would benefit from explanation, and I certainly wouldn't be able to replicate the results from this explanation.\n\n\nWe\nwill include such a description in the appendix, with pseudocode for\nthe construction of such an automaton from a set of core roles,\nnoncore roles, and continuation roles.\n\n>It had been claimed in Section 4.3 that direct comparison between the proposed method and neural-weighted finite transducers is possible. Maybe you meant direct theoretical comparison, but I definitely would have liked to see an experimental comparison between the two. The advantages claimed in Section 4.3 are legitimate, but I am not sure how much difference they make in practice.\n\nWe did indeed mean theoretical comparisons, but you\nraise a very good point.  The main reason we did not include such a\ncomparison is that it is not clear what a \"canonical\" neural-weighted\nFST would look like for this task. We saw two possibilities -- either we\nuse the automaton we already generated, and learn edge weights for\nthat automaton, or we construct a small highly-ambiguous automaton, and\nlearn weights for that (a la Rastogi et al. (2016)).  In the former case, with no additional\nweight sharing, we would expect the high number of edges to make learning edge weights difficult.\nIn the latter case, there is no obvious topology to choose -- for instance, we could chose that used in Rastogi et al. (2016),\nand exclude epsilon transitions (as our input and output sequences are always aligned), but the resulting\nmodel would simply be a CRF (albeit one with an unusual parameterization).\n"
            }
          ]
        },
        {
          "id": "VJkSEjqbIYJ",
          "replyTo": "Z6qXdnCIv3G",
          "title": "Response to Reviewer 1EHx ",
          "signatures": [
            "ICLR.cc/2022/Conference/Paper1498/Authors"
          ],
          "invitations": [
            "ICLR.cc/2022/Conference/Paper1498/-/Official_Comment"
          ],
          "author": "ICLR.cc/2022/Conference/Paper1498/Authors",
          "posted": "2021-11-11",
          "cdate": 1636643742384,
          "tcdate": 1636643742384,
          "mdate": 1636643742384,
          "tmdate": 1636643742384,
          "fields": [
            {
              "label": "comment",
              "value": "Thank you for your feedback. \n\n> I think a more systematic exploration even within the hierarchy of regular languages to test the limits of the approach would have been more insightful.\n\nWe agree that an investigation with\nmore complicated artificial data could be insightful to better\nunderstand which data properties lead to significant improvements\nwith constrained training.  We hope to do this in future work.\n\n>The improvement in the SRL task also seems to be incremental and the need to induce regular language for various practical structured prediction tasks could be difficult in certain cases. \n\nWe would argue the opposite -- regular languages can provide a common framework for unifying many different structures. When approaching a new structured prediction task, defining a regular language for that structure will often be simpler than devising a new model architecture for that structure."
            }
          ]
        },
        {
          "id": "KhzC-eEEA8",
          "replyTo": "pnRBxY2lmV",
          "title": "Respose to Reviewer ephA",
          "signatures": [
            "ICLR.cc/2022/Conference/Paper1498/Authors"
          ],
          "invitations": [
            "ICLR.cc/2022/Conference/Paper1498/-/Official_Comment"
          ],
          "author": "ICLR.cc/2022/Conference/Paper1498/Authors",
          "posted": "2021-11-11",
          "cdate": 1636644206182,
          "tcdate": 1636644206182,
          "mdate": 1636644206182,
          "tmdate": 1636644206182,
          "fields": [
            {
              "label": "comment",
              "value": "Thank you kindly for your feedback.  We are happy that you found our\nwork to be a worthwhile contribution.\n\nWe would like to adress a few of your concerns.\n> CRF’s quadratic dependence on tag set size, and the mapping from NFA edges to tags means that for many constraint sets, this solution will be infeasible.\n\nThis is indeed a topic that\ndeserves more discussion in our paper. We will expand\nsection 4.2 to discuss performance more generally, discussing when\nour approach is intractable, when automaton minimization, manual or\nautomatic, can make it tractable, and general performance tradeoffs\nbetween RegCCRFs and CRFs. We will make sure clarify the content in\nthe process.\n\n>I didn’t find the proofs in Section 5 particularly compelling - they were easy to follow, but they extend almost trivially from definitions. In particular, the impact of training with constraints seems to (1) assume perfect minimization of the training objective and (2) ignore generalization error entirely. However, the synthetic data experiments do a good job compensating for this.\n\nWe agree that they follow quite trivially from the definitions, but felt they needed to be stated explicitly to\ngive proper context for the synthetic data experiments. To make\nspace for further changes, we will possibly move the proofs\nthemselves to an appendix, while keeping the theorem statements in the text.\nWe agree that our assumptions are unrealistically restrictive -- as\nyou note, we present the experiments to try to make up for these\nshortcomings.\n\n> * I think it would be informative to include the number constraint failures in the unconstrained model.\n> * It would also be informative to include an unconstrained model that has the same computational concessions as the constrained model (removal of rare labels).\n\nBoth of your suggestions for\nimprovement should be doable within the discussion period -- we can\neasily count the number of CRF predictions which violate our\nconstraints, and we can use the same models we trained for\nconstrained decoding, but decoded without constraints, to give a\nCRF-with-reduced-tagset baseline.  We will update our submission\nupon performing these experiments.\n"
            }
          ]
        },
        {
          "id": "0rzvgyQBbSv",
          "replyTo": "KhzC-eEEA8",
          "title": "Thanks",
          "signatures": [
            "ICLR.cc/2022/Conference/Paper1498/Reviewer_ephA"
          ],
          "invitations": [
            "ICLR.cc/2022/Conference/Paper1498/-/Official_Comment"
          ],
          "author": "ICLR.cc/2022/Conference/Paper1498/Reviewer_ephA",
          "posted": "2021-11-26",
          "cdate": 1637958719704,
          "tcdate": 1637958719704,
          "mdate": 1637958719704,
          "tmdate": 1637958719704,
          "fields": [
            {
              "label": "comment",
              "value": "Thanks to the authors for their response. I'm glad to hear that you plan to include the two improvements I asked for in the next version."
            }
          ]
        },
        {
          "id": "KdEQEkFhgWI",
          "replyTo": "jbrgwbv8nD",
          "title": "Paper Decision",
          "signatures": [
            "ICLR.cc/2022/Conference/Program_Chairs"
          ],
          "invitations": [
            "ICLR.cc/2022/Conference/Paper1498/-/Decision"
          ],
          "author": "ICLR.cc/2022/Conference/Program_Chairs",
          "posted": "2022-01-20",
          "cdate": 1642696939661,
          "tcdate": 1642696939661,
          "mdate": null,
          "tmdate": 1642696939661,
          "fields": [
            {
              "label": "decision",
              "value": "Accept (Poster)"
            },
            {
              "label": "comment",
              "value": "This paper does as it’s title suggests, it introduces an algorithm for constraining a CRF’s output space to correspond to a pre-specified regular language. The authors build upon a wealth of prior work aiming to enable CRFs to capture particular non-local dependencies and output constraints and present a coherent general algorithm to specify such constraints with a regular language. This is a clearly presented and well motivated contribution.\n\nThe reviewers predominantly agree that this work is clearly and rigorously presented and that the formalisation of constraints for CRFs through regular languages is a useful contribution for practitioners. One reviewer questioned the utility of constraining the output distribution at training time. In response the authors convincingly argue that unconstrained models will fail to learn the data generating distribution when non-local constraints exist in the data and have included a clear synthetic example of this in the paper.\n\nThe most significant weakness identified of this paper is the limited experimentation, consisting of one synthetic experiment and an application to semantic role labelling. The key motivation for formalising constraints on CRFs with regular languages is the argument that this allows model builders to use a familiar formalism across disparate tasks rather than producing bespoke solutions for each. As such it would be informative when assessing the contribution of this work to see a number of practical examples of task output spaces formalised as regular languages such that we can form an intuition for how natural this representation is for more than one task, while also shedding light on the ease, or otherwise, of the crucial processing of minimising the representation to maximise efficiency.\n\nWhile the application to a broader range of tasks would definitely strengthen this paper, in its current form it provides a useful formalism that will be of interest to those working in structured learning and as such is a contribution worthy of publication."
            }
          ]
        },
        {
          "id": "7embHJ9kF3",
          "replyTo": "jbrgwbv8nD",
          "title": "Minor update to account for a software bug",
          "signatures": [
            "~Sean_Papay1"
          ],
          "invitations": [
            "ICLR.cc/2022/Conference/Paper1498/-/Public_Comment"
          ],
          "author": "~Sean_Papay1",
          "posted": "2023-09-11",
          "cdate": 1694442332535,
          "tcdate": 1694442332535,
          "mdate": 1694442332535,
          "tmdate": 1694442332535,
          "fields": [
            {
              "label": "comment",
              "value": "Due to a software bug in our inference procedure, our initial publication reported evaluation scores which were lower than their true values. We have subsequently fixed this bug and performed a new evaluation and analysis. While none of our main findings are affected by this, some of the details in our analyses, such as the specifics of precision-recall tradeoffs, do look different. We have uploaded an updated version of this paper to arxiv [here](https://arxiv.org/abs/2106.07306), which reports accurate evaluation scores and which includes some updated analysis."
            }
          ]
        }
      ]
    }
  },
  "comments": {
    "attention-with-markov": [
      {
        "id": "2026-12-03-quietlemma",
        "name": "quietlemma",
        "github": "quietlemma",
        "date": "2026-12-03",
        "body": "It's rare to see a loss-landscape result this explicit. Restricting to binary first-order chains makes the global minimum (the bigram predictor) and the bad local minimum (the unigram predictor) easy to state.",
        "sample": true
      },
      {
        "id": "2026-12-06-pnatarajan",
        "name": "Priya Natarajan",
        "github": "pnatarajan",
        "date": "2026-12-06",
        "body": "Does the bad local minimum survive without weight tying between the embedding and output layers? I remember tying being part of the condition.",
        "sample": true
      },
      {
        "id": "2026-12-07-trivera",
        "name": "Tomás Rivera",
        "github": "trivera",
        "date": "2026-12-07",
        "body": "As I read it, tying is part of the condition, together with the chain's switching probabilities summing to more than 1. Worth checking against the theorem statement, though.",
        "replyTo": "2026-12-06-pnatarajan",
        "sample": true
      },
      {
        "id": "2026-12-13-swhitfield",
        "name": "Sam Whitfield",
        "github": "swhitfield",
        "date": "2026-12-13",
        "body": "Related: \"The Evolution of Statistical Induction Heads\" (Edelman et al., 2024) studies in-context learning of Markov chains. Models there also pass through a unigram stage before learning bigram statistics.",
        "sample": true
      },
      {
        "id": "2026-12-16-rabebe",
        "name": "Ruth Abebe",
        "github": "rabebe",
        "date": "2026-12-16",
        "body": "The setting is very narrow. I'd like to know whether the landscape picture holds for larger state spaces or higher-order chains, or whether it is specific to the binary case.",
        "sample": true
      }
    ],
    "formal-languages-survey": [
      {
        "id": "2026-12-01-rabebe",
        "name": "Ruth Abebe",
        "github": "rabebe",
        "date": "2026-12-01",
        "body": "The tables organized by attention type, precision and position encoding saved me weeks when I started reading this literature. The survey makes it obvious why two papers can seem to contradict each other.",
        "sample": true
      },
      {
        "id": "2026-12-04-jmbeki",
        "name": "Jonah Mbeki",
        "github": "jmbeki",
        "date": "2026-12-04",
        "body": "Newcomer question: what is the practical difference between unique hard attention, average hard attention and softmax attention?",
        "sample": true
      },
      {
        "id": "2026-12-05-mokafor",
        "name": "Mira Okafor",
        "github": "mokafor",
        "date": "2026-12-05",
        "body": "Unique hard attention puts all its weight on one position with the highest score. Average hard attention spreads it evenly over all positions tied for the highest score. Softmax weights every position. The difference matters: averaging lets a model count, so it can recognize majority, while unique hard attention stays within AC⁰. With logarithmic precision, softmax transformers are in TC⁰.",
        "replyTo": "2026-12-04-jmbeki",
        "featured": "A clear, patient answer to a newcomer’s question.",
        "sample": true,
        "thanks": [
          {
            "github": "jmbeki",
            "date": "2026-12-05",
            "name": "Jonah Mbeki"
          },
          {
            "github": "rabebe",
            "date": "2026-12-08",
            "name": "Ruth Abebe"
          },
          {
            "github": "hsato",
            "date": "2026-12-12",
            "name": "Hana Sato"
          }
        ]
      },
      {
        "id": "2026-12-12-hsato",
        "name": "Hana Sato",
        "github": "hsato",
        "date": "2026-12-12",
        "body": "There has been a lot of progress since the survey, including exact characterizations such as masked unique hard attention and the star-free languages, and the C-RASP results on counting. A FLiKi page tracking which entries in the tables have since been settled would be great.",
        "sample": true
      },
      {
        "id": "2026-12-14-fandersson",
        "name": "Felix Andersson",
        "github": "fandersson",
        "date": "2026-12-14",
        "body": "I wish the survey said more about learnability. Readers often take \"expressible\" to mean \"will be learned\", and a short section on that gap, even just pointers, would prevent a common misreading.",
        "sample": true
      },
      {
        "id": "2026-12-22-0602-pnatarajan",
        "name": "Priya Natarajan",
        "github": "pnatarajan",
        "date": "2026-12-22",
        "body": "I wasn't sure where to post this, but this page seems right, since I could use some help.\n\nI reread the survey this week and finally understood something that had bugged me for a while: how PARITY can be both impossible and possible for transformers. Here's the longer version. It starts with perceptrons and ends with a question about what \"recognize\" should mean. 🧵\n\n**The impossibility results**\nHahn (2020) https://arxiv.org/abs/1906.06755 showed two things. With hard attention, a transformer can't recognize PARITY. With softmax attention, changing one input symbol changes the output by only O(1/n), so the model can't stay confidently right as inputs get longer. Hao, Angluin & Frank (2022) https://arxiv.org/abs/2204.06618 then put unique-hard-attention transformers inside AC⁰, and PARITY is famously not in AC⁰ (Furst, Saxe & Sipser 1984; Ajtai 1983).\n\n(Fun fact: parity was also the hard example in Minsky & Papert's Perceptrons, back in 1969.)\n\n**The possibility result**\nChiang & Cholak (2022) https://arxiv.org/abs/2202.12172 built a softmax transformer that does recognize PARITY, at every length. No contradiction with Hahn: the gap between its accept and reject outputs shrinks as n grows, just as the O(1/n) bound predicts. Adding layer normalization brings the gap back up to a constant, and layer norm is exactly the kind of component the bound doesn't cover.\n\n**So what actually differs?**\nThe survey's point, as I read it, is that results disagree because their assumptions do. For PARITY I count three:\n• attention: unique hard, average hard, or softmax\n• precision: fixed, O(log n), or unbounded\n• acceptance: does the output only need the right sign, or a margin that stays bounded away from 0?\nHahn's softmax result is about the third one, and Chiang & Cholak meet it only with layer norm.\n\n**Where I'd like help**\n(1) Is there a clean statement that softmax attention, with a constant margin and no layer norm, can't do PARITY at O(log n) precision? The O(1/n) argument handles exact arithmetic, but I'm not sure it survives rounding.\n(2) Merrill & Sabharwal (2023) https://arxiv.org/abs/2207.00729 put log-precision transformers in uniform TC⁰, and PARITY is in TC⁰, so the upper bound doesn't rule it out either. Is anything known in the other direction, i.e. a TC⁰ language that log-precision transformers provably can't recognize?\n\nFeedback very welcome. If this holds up, I'll turn it into a one-page cheat sheet for the reading group.",
        "time": "06:02",
        "featured": "Lays out why results about the same language disagree, then asks precise questions.",
        "sample": true,
        "thanks": [
          {
            "github": "nhaddad",
            "date": "2026-12-23",
            "name": "Noor Haddad"
          },
          {
            "github": "quietlemma",
            "date": "2026-12-23",
            "name": "quietlemma"
          },
          {
            "github": "tlindqvist",
            "date": "2026-12-24",
            "name": "theo"
          }
        ]
      },
      {
        "id": "2026-12-22-1209-fandersson",
        "name": "Felix Andersson",
        "github": "fandersson",
        "date": "2026-12-22",
        "body": "I haven't read through all of this yet, but I think @mokafor has been thinking about margins for the reading group too.",
        "time": "12:09",
        "replyTo": "2026-12-22-0602-pnatarajan",
        "sample": true
      },
      {
        "id": "2026-12-22-1326-jmbeki",
        "name": "Jonah Mbeki",
        "github": "jmbeki",
        "date": "2026-12-22",
        "body": "Re the fun fact: Perceptrons is also often blamed for cooling interest in neural networks for years, so parity has a long history of ruining everyone's day 🙂",
        "time": "13:26",
        "replyTo": "2026-12-22-0602-pnatarajan",
        "sample": true
      },
      {
        "id": "2026-12-22-1425-mokafor",
        "name": "Mira Okafor",
        "github": "mokafor",
        "date": "2026-12-22",
        "body": "On (1): I don't think it carries over for free. Hahn's argument uses the fact that the exact model is Lipschitz: nudge one input, and the output moves a little. Once you round to O(log n) bits at every layer, the model isn't Lipschitz anymore. Rounding is a step function, and steps are what hard attention is made of.\n\nSo the clean version of the statement is about the exact real-valued model. For the rounded one, I'd want to see an actual proof before believing either answer.",
        "time": "14:25",
        "replyTo": "2026-12-22-0602-pnatarajan",
        "sample": true,
        "thanks": [
          {
            "github": "pnatarajan",
            "date": "2026-12-22",
            "name": "Priya Natarajan"
          }
        ]
      },
      {
        "id": "2026-12-22-1442-pnatarajan",
        "name": "Priya Natarajan",
        "github": "pnatarajan",
        "date": "2026-12-22",
        "body": "Oh, that's a good point. So the rounding can do real work, not just add noise?",
        "time": "14:42",
        "replyTo": "2026-12-22-1425-mokafor",
        "sample": true
      },
      {
        "id": "2026-12-22-1532-mokafor",
        "name": "Mira Okafor",
        "github": "mokafor",
        "date": "2026-12-22",
        "body": "Yes. With enough steps you can build something that behaves like hard attention. That's also why the survey treats precision as its own assumption rather than an implementation detail.",
        "time": "15:32",
        "replyTo": "2026-12-22-1442-pnatarajan",
        "sample": true
      },
      {
        "id": "2026-12-22-1549-rabebe",
        "name": "Ruth Abebe",
        "github": "rabebe",
        "date": "2026-12-22",
        "body": "On (2), careful about which TC⁰. Against non-uniform TC⁰ the separation is easy: a transformer with fixed rational weights decides a decidable language, while non-uniform TC⁰ contains undecidable unary languages. Against uniform TC⁰ I don't know of a clean separation, but I might be behind. The literature moves fast.",
        "time": "15:49",
        "replyTo": "2026-12-22-0602-pnatarajan",
        "sample": true
      },
      {
        "id": "2026-12-22-1603-pnatarajan",
        "name": "Priya Natarajan",
        "github": "pnatarajan",
        "date": "2026-12-22",
        "body": "Right, I meant uniform. Thanks, that's a useful sanity check.",
        "time": "16:03",
        "replyTo": "2026-12-22-1549-rabebe",
        "sample": true
      },
      {
        "id": "2026-12-23-0735-nhaddad",
        "name": "Noor Haddad",
        "github": "nhaddad",
        "date": "2026-12-23",
        "body": "What's the difference between fixed precision and O(log n) precision from the point of view of the circuit?\nJust trying to follow the conversation above",
        "time": "07:35",
        "replyTo": "2026-12-22-0602-pnatarajan",
        "sample": true
      },
      {
        "id": "2026-12-23-0751-pnatarajan",
        "name": "Priya Natarajan",
        "github": "pnatarajan",
        "date": "2026-12-23",
        "body": "Fixed precision means the number of bits doesn't grow with the input: think 32 bits, forever. O(log n) precision means the number of bits can grow, slowly, with the input length n. In circuit terms, each number is a bundle of wires, and with log precision the bundles get wider as inputs get longer.\n\nThat matters because with about log n bits you can write down any count up to n exactly, so averaging attention can count. With a fixed number of bits, once n is large enough, 1/n rounds to zero and counting breaks.",
        "time": "07:51",
        "replyTo": "2026-12-23-0735-nhaddad",
        "sample": true,
        "thanks": [
          {
            "github": "nhaddad",
            "date": "2026-12-23",
            "name": "Noor Haddad"
          }
        ]
      },
      {
        "id": "2026-12-23-0815-nhaddad",
        "name": "Noor Haddad",
        "github": "nhaddad",
        "date": "2026-12-23",
        "body": "OHH ok, thank you!",
        "time": "08:15",
        "replyTo": "2026-12-23-0751-pnatarajan",
        "sample": true
      },
      {
        "id": "2026-12-23-0820-nhaddad",
        "name": "Noor Haddad",
        "github": "nhaddad",
        "date": "2026-12-23",
        "body": "So is that why the Chiang & Cholak construction needs more bits as n grows? Because it has to tell k ones from k+1?",
        "time": "08:20",
        "replyTo": "2026-12-23-0751-pnatarajan",
        "sample": true
      },
      {
        "id": "2026-12-23-0851-mokafor",
        "name": "Mira Okafor",
        "github": "mokafor",
        "date": "2026-12-23",
        "body": "Pretty much! Attention averages over the input, which gives you k/n, the fraction of 1s. Telling k/n from (k+1)/n means resolving a difference of 1/n, and that takes about log n bits.",
        "time": "08:51",
        "replyTo": "2026-12-23-0820-nhaddad",
        "sample": true
      },
      {
        "id": "2026-12-23-0902-nhaddad",
        "name": "Noor Haddad",
        "github": "nhaddad",
        "date": "2026-12-23",
        "body": "Ah ok, it's getting clearer 🙂",
        "time": "09:02",
        "replyTo": "2026-12-23-0851-mokafor",
        "sample": true
      },
      {
        "id": "2026-12-23-1053-quietlemma",
        "name": "quietlemma",
        "github": "quietlemma",
        "date": "2026-12-23",
        "body": "Why stop at sign versus margin? There seems to be a whole spectrum: constant margin, 1/poly(n) margin, 2^(-poly(n)) margin. I'd guess each could give a different class, the same way precision does. Is there a paper that lines those up?",
        "time": "10:53",
        "replyTo": "2026-12-22-0602-pnatarajan",
        "sample": true
      },
      {
        "id": "2026-12-23-1621-pnatarajan",
        "name": "Priya Natarajan",
        "github": "pnatarajan",
        "date": "2026-12-23",
        "body": "That's exactly the right question, and I don't know of one. If anyone does, please post it here. Either way, I'll add it to the cheat sheet as an open question.",
        "time": "16:21",
        "replyTo": "2026-12-23-1053-quietlemma",
        "sample": true
      }
    ],
    "non-uniform-language-identification": [
      {
        "id": "2026-12-17-mokafor",
        "name": "Mira Okafor",
        "github": "mokafor",
        "date": "2026-12-17",
        "body": "A summary for anyone who hasn't read it yet. In Gold's model, the learner only has to be right eventually. Non-uniform identification asks for a bound d*(L) for each target: after seeing d*(L) distinct strings of L, in any order, the learner is right. The even numbers and all natural numbers are identifiable in the limit but not non-uniformly, since an adversary can show you as many even numbers as it likes before an odd one. The main theorem says a collection is non-uniformly identifiable exactly when any two languages in it have finite intersection and, for each language, its proper sublanguages in the collection have bounded size.",
        "sample": true,
        "thanks": [
          {
            "github": "trivera",
            "date": "2026-12-18",
            "name": "Tomás Rivera"
          },
          {
            "github": "swhitfield",
            "date": "2026-12-21",
            "name": "Sam Whitfield"
          }
        ]
      },
      {
        "id": "2026-12-18-trivera",
        "name": "Tomás Rivera",
        "github": "trivera",
        "date": "2026-12-18",
        "body": "Why count distinct examples rather than time steps?",
        "sample": true
      },
      {
        "id": "2026-12-19-pnatarajan",
        "name": "Priya Natarajan",
        "github": "pnatarajan",
        "date": "2026-12-19",
        "body": "If repeats counted, an adversary could repeat one string indefinitely, and no finite bound in time steps would hold for any interesting collection. Counting distinct strings is what makes the bound meaningful.",
        "replyTo": "2026-12-18-trivera",
        "sample": true
      },
      {
        "id": "2026-12-21-swhitfield",
        "name": "Sam Whitfield",
        "github": "swhitfield",
        "date": "2026-12-21",
        "body": "The trace-coloring result is striking: coloring each prefix of each example with one of two colors makes every countable collection of infinite languages non-uniformly identifiable. The authors motivate it with chain-of-thought traces. Is the coloring rule carrying so much information that the result is closer to being told the answer?",
        "sample": true
      },
      {
        "id": "2026-12-23-rabebe",
        "name": "Ruth Abebe",
        "github": "rabebe",
        "date": "2026-12-23",
        "body": "The theorems are clean, but the LLM motivation feels loose. The guarantees are worst case over every order of presentation, which is far from how training data arrive. I'd like a discussion of what changes if examples are drawn at random.",
        "sample": true
      }
    ],
    "regular-constrained-crfs": [
      {
        "id": "2026-12-14-mokafor",
        "name": "Mira Okafor",
        "github": "mokafor",
        "date": "2026-12-14",
        "body": "For FLaNN folks, a nice way to read the construction: a plain linear-chain CRF can put positive probability on every label sequence that avoids forbidden bigrams, so its support is a local language. Using automaton edges as tags is the classic trick that every regular language is the image of a local language under a letter-to-letter map (Medvedev). So a RegCCRF is a CRF over a local language, followed by a projection.\n\nOne question: if two accepting paths spell the same label string, the string's probability is a sum over paths, and the best path need not be the best string. Is that why the claim that finding the best path is the same as finding the best string (point 2 in reviewer 82Jb's summary) needs an unambiguous automaton?",
        "sample": true
      },
      {
        "id": "2026-12-16-trivera",
        "name": "Tomás Rivera",
        "github": "trivera",
        "date": "2026-12-16",
        "body": "That's how I read it too. With an unambiguous automaton each string in the language has exactly one accepting path, so path and string probabilities coincide. A DFA always qualifies, but determinizing can blow up the number of states. Since the tags are edges, inference is roughly quadratic in the number of edges, which reviewer ephA also points out. Constraints like \"at most k spans of each type\" get expensive quickly.",
        "replyTo": "2026-12-14-mokafor",
        "sample": true,
        "thanks": [
          {
            "github": "mokafor",
            "date": "2026-12-17",
            "name": "Mira Okafor"
          }
        ]
      },
      {
        "id": "2026-12-18-pnatarajan",
        "name": "Priya Natarajan",
        "github": "pnatarajan",
        "date": "2026-12-18",
        "body": "Has anyone put a RegCCRF output layer on a transformer encoder for a formal-language task? Bounded-depth Dyck or parity would be natural, since both are regular. The constraint guarantees well-formed outputs, but I'm more curious whether constrained training changes what the encoder learns, compared with constraining only at decoding. The synthetic experiments in Section 6 look like a good starting point.",
        "sample": true
      },
      {
        "id": "2026-12-20-swhitfield",
        "name": "Sam Whitfield",
        "github": "swhitfield",
        "date": "2026-12-20",
        "body": "I'd be interested in this too. If you compare against their numbers, note the authors' 2023 post below: a bug in their inference code had lowered the reported scores, and the updated arXiv version has the corrected results.",
        "replyTo": "2026-12-18-pnatarajan",
        "sample": true
      },
      {
        "id": "2026-12-22-rabebe",
        "name": "Ruth Abebe",
        "github": "rabebe",
        "date": "2026-12-22",
        "body": "The gain on semantic role labeling is modest. I'd like to know how often the unconstrained model's outputs violate the constraints at all. If violations are rare, constrained decoding can only help a little, and the interesting question becomes when constrained training helps.",
        "sample": true
      },
      {
        "id": "2026-12-24-quietlemma",
        "name": "quietlemma",
        "github": "quietlemma",
        "date": "2026-12-24",
        "body": "Credit to the authors for posting the 2023 correction publicly and updating the arXiv version. I wish more papers did this.",
        "sample": true
      }
    ],
    "songmae": [
      {
        "id": "2026-12-06-jmbeki",
        "name": "Jonah Mbeki",
        "github": "jmbeki",
        "date": "2026-12-06",
        "body": "What is the connection to formal languages here? I'm curious why this is in the archive.",
        "sample": true
      },
      {
        "id": "2026-12-07-hsato",
        "name": "Hana Sato",
        "github": "hsato",
        "date": "2026-12-07",
        "body": "Birdsong syntax has a long history of finite-state and Markov models, especially for Bengalese finch song. Those analyses start from a sequence of syllable labels, so an encoder that segments and classifies syllables well sits upstream of the grammar questions we care about.",
        "replyTo": "2026-12-06-jmbeki",
        "sample": true,
        "thanks": [
          {
            "github": "jmbeki",
            "date": "2026-12-07",
            "name": "Jonah Mbeki"
          }
        ]
      },
      {
        "id": "2026-12-09-pnatarajan",
        "name": "Priya Natarajan",
        "github": "pnatarajan",
        "date": "2026-12-09",
        "body": "The point that encoders borrowed from speech use time steps too coarse for syllables is well taken. Working at 2 ms resolution is a design choice I'd like to see in other bioacoustics work.",
        "sample": true
      },
      {
        "id": "2026-12-14-fandersson",
        "name": "Felix Andersson",
        "github": "fandersson",
        "date": "2026-12-14",
        "body": "On a first read I couldn't tell how much of the gain comes from the finer resolution and how much from pretraining on birdsong. Retraining a baseline encoder at the same resolution on the same data would separate the two.",
        "sample": true
      },
      {
        "id": "2026-12-20-swhitfield",
        "name": "Sam Whitfield",
        "github": "swhitfield",
        "date": "2026-12-20",
        "body": "A later bioRxiv preprint on bird vocalization detection uses SongMAE as the student in a distillation setup with a vision-language teacher. It's useful for seeing how the encoder does on detection outside the authors' own benchmarks.",
        "sample": true
      }
    ],
    "thinking-like-transformers": [
      {
        "id": "2026-12-02-hsato",
        "name": "Hana Sato",
        "github": "hsato",
        "date": "2026-12-02",
        "body": "Still the paper I give new students first. Writing the RASP program before asking whether a model can learn the task changed how I think about layer and head counts. The histogram and sort programs are short enough to trace by hand.",
        "sample": true
      },
      {
        "id": "2026-12-04-fandersson",
        "name": "Felix Andersson",
        "github": "fandersson",
        "date": "2026-12-04",
        "body": "RASP is more generous than a real transformer in ways that matter. Aggregate averages exactly, element-wise operations can be any function, and selector_width hides a construction that needs a beginning-of-sequence token and an MLP. So \"there is a short RASP program\" is weaker evidence that a task is learnable than it looks. RASP-L (Zhou et al., 2023) restricts the language for exactly this reason.",
        "featured": "A fair critique that names the specific assumptions and points to follow-up work.",
        "sample": true
      },
      {
        "id": "2026-12-05-mokafor",
        "name": "Mira Okafor",
        "github": "mokafor",
        "date": "2026-12-05",
        "body": "Agreed, especially on precision. The survey on this site is a good map of which of these assumptions change the expressivity results.",
        "replyTo": "2026-12-04-fandersson",
        "sample": true
      },
      {
        "id": "2026-12-07-jmbeki",
        "name": "Jonah Mbeki",
        "github": "jmbeki",
        "date": "2026-12-07",
        "body": "If you want to run RASP programs as actual weights, Tracr (Lindner et al., 2023) compiles a variant of RASP into transformer parameters. The compiled models are useful as ground truth for interpretability methods.",
        "sample": true,
        "thanks": [
          {
            "github": "hsato",
            "date": "2026-12-08",
            "name": "Hana Sato"
          },
          {
            "github": "fandersson",
            "date": "2026-12-09",
            "name": "Felix Andersson"
          }
        ]
      },
      {
        "id": "2026-12-09-quietlemma",
        "name": "quietlemma",
        "github": "quietlemma",
        "date": "2026-12-09",
        "body": "Is there a characterization of exactly which languages RASP programs recognize? Without limits on precision and on the element-wise functions, it seems like it could be very large.",
        "sample": true
      },
      {
        "id": "2026-12-10-hsato",
        "name": "Hana Sato",
        "github": "hsato",
        "date": "2026-12-10",
        "body": "Not for full RASP, as far as I know. The exact results are for restricted versions: B-RASP, which corresponds to masked hard-attention transformers and recognizes exactly the star-free languages, and C-RASP, which adds counting.",
        "replyTo": "2026-12-09-quietlemma",
        "sample": true
      }
    ],
    "transformer-cookbook": [
      {
        "id": "2026-12-02-hsato",
        "name": "Hana Sato",
        "github": "hsato",
        "date": "2026-12-02",
        "body": "Bookmarked. Having the standard constructions in one place with one notation is a real service, and the worked examples are what I'll point students to.",
        "sample": true
      },
      {
        "id": "2026-12-08-jmbeki",
        "name": "Jonah Mbeki",
        "github": "jmbeki",
        "date": "2026-12-08",
        "body": "How do the recipes deal with layer normalization? Several constructions in earlier papers break once layer norm is added, so I'd like to know which recipes survive it as written.",
        "sample": true
      },
      {
        "id": "2026-12-15-fandersson",
        "name": "Felix Andersson",
        "github": "fandersson",
        "date": "2026-12-15",
        "body": "For each recipe, I'd like a line on the precision and weight magnitudes it needs as the input length grows. Simulating hard attention with softmax usually needs weights that grow with n, and that is often where a construction stops being realistic.",
        "sample": true
      },
      {
        "id": "2026-12-18-mokafor",
        "name": "Mira Okafor",
        "github": "mokafor",
        "date": "2026-12-18",
        "body": "This pairs well with Thinking Like Transformers on this site. Many recipes have a natural RASP counterpart, and compiling them with Tracr would be a nice exercise for a reading group.",
        "sample": true
      },
      {
        "id": "2026-12-26-1002-swhitfield",
        "name": "Sam Whitfield",
        "github": "swhitfield",
        "date": "2026-12-26",
        "body": "I wasn't sure where to post this, but I'm stuck and could use a hand.\n\nI'm hand-building the balanced-brackets recipe in PyTorch, with ordinary softmax attention in place of hard attention. It works on short strings, but somewhere past length 200 it starts accepting strings that aren't balanced, like ones where a prefix dips below zero and then recovers. What am I doing wrong?\n\nMy setup:\n• layer 1: uniform causal attention to get (#open − #close) / i at each position i\n• layer 2: attend to the position with the most negative prefix value, and check that it's ≥ 0\n• output: accept if layer 2 passes and the final value is 0",
        "time": "10:02",
        "sample": true
      },
      {
        "id": "2026-12-26-1040-fandersson",
        "name": "Felix Andersson",
        "github": "fandersson",
        "date": "2026-12-26",
        "body": "My guess is layer 2. Softmax with a fixed scale doesn't pick out a single position, it averages. If one prefix dips to −1 and the rest are positive, that position gets only a small share of the weight, and the average still comes out ≥ 0. In a long string the bad position gets outvoted.\n\nTry multiplying the layer-2 scores by something that grows with the length. Keep in mind your prefix values are divided by i, so a dip of one bracket is only worth about 1/n.",
        "time": "10:40",
        "replyTo": "2026-12-26-1002-swhitfield",
        "sample": true,
        "thanks": [
          {
            "github": "swhitfield",
            "date": "2026-12-26",
            "name": "Sam Whitfield"
          }
        ]
      },
      {
        "id": "2026-12-26-1158-swhitfield",
        "name": "Sam Whitfield",
        "github": "swhitfield",
        "date": "2026-12-26",
        "body": "@fandersson that was it!! I tried log n first, which helped but wasn't enough. n log n works on everything I've tried, up to length 5000. Is that the right rate, or did I get lucky?",
        "time": "11:58",
        "replyTo": "2026-12-26-1040-fandersson",
        "sample": true
      },
      {
        "id": "2026-12-26-1231-trivera",
        "name": "Tomás Rivera",
        "github": "trivera",
        "date": "2026-12-26",
        "body": "n log n is right for your setup. To put all but ε of the attention on the one position that matters, its score has to beat each of the other n − 1 by about log(n/ε). Your raw scores can differ by as little as 1/n, because the prefix values are divided by i, so the scale has to be about n · log(n/ε).\n\nIf the raw gap were a constant, log n alone would do.",
        "time": "12:31",
        "replyTo": "2026-12-26-1158-swhitfield",
        "sample": true,
        "thanks": [
          {
            "github": "nhaddad",
            "date": "2026-12-26",
            "name": "Noor Haddad"
          },
          {
            "github": "swhitfield",
            "date": "2026-12-26",
            "name": "Sam Whitfield"
          }
        ]
      },
      {
        "id": "2026-12-26-1305-nhaddad",
        "name": "Noor Haddad",
        "github": "nhaddad",
        "date": "2026-12-26",
        "body": "Is this the same log n as in the precision discussion on the survey page? Sorry if that's a naive question",
        "time": "13:05",
        "replyTo": "2026-12-26-1231-trivera",
        "sample": true
      },
      {
        "id": "2026-12-26-1320-trivera",
        "name": "Tomás Rivera",
        "github": "trivera",
        "date": "2026-12-26",
        "body": "Not naive at all! They're cousins rather than the same thing. Here it's the size of a weight; over there it's a number of bits. They meet in the middle, though: a scale of n log n takes only about log n bits to write down, so this fix stays within log precision.",
        "time": "13:20",
        "replyTo": "2026-12-26-1305-nhaddad",
        "sample": true
      },
      {
        "id": "2026-12-26-1544-hsato",
        "name": "Hana Sato",
        "github": "hsato",
        "date": "2026-12-26",
        "body": "Would you be up for posting the notebook? The broken and fixed versions side by side would make a great exercise for the reading group.",
        "time": "15:44",
        "replyTo": "2026-12-26-1002-swhitfield",
        "sample": true
      },
      {
        "id": "2026-12-26-1610-swhitfield",
        "name": "Sam Whitfield",
        "github": "swhitfield",
        "date": "2026-12-26",
        "body": "Sure, I'll clean it up and post a link here this week 🙂",
        "time": "16:10",
        "replyTo": "2026-12-26-1544-hsato",
        "sample": true
      }
    ],
    "transformers-learn-shortcuts": [
      {
        "id": "2026-12-03-pnatarajan",
        "name": "Priya Natarajan",
        "github": "pnatarajan",
        "date": "2026-12-03",
        "body": "Bringing Krohn–Rhodes theory into this area was a great move. Splitting semiautomata into solvable and non-solvable gives a clean prediction: constant depth suffices for the first, while the second needs depth that grows with the sequence length unless TC⁰ = NC¹.",
        "sample": true
      },
      {
        "id": "2026-12-06-trivera",
        "name": "Tomás Rivera",
        "github": "trivera",
        "date": "2026-12-06",
        "body": "The constructions show that shallow solutions exist. The experiments show that gradient descent finds solutions that work in distribution but break when the input statistics change. Those are different claims, and the title blurs them. I'm not convinced we know the trained networks implement anything like the constructed shortcuts.",
        "featured": "Separates what the constructions prove from what the experiments show.",
        "sample": true,
        "thanks": [
          {
            "github": "pnatarajan",
            "date": "2026-12-07",
            "name": "Priya Natarajan"
          }
        ]
      },
      {
        "id": "2026-12-08-fandersson",
        "name": "Felix Andersson",
        "github": "fandersson",
        "date": "2026-12-08",
        "body": "Has anyone measured empirically how the depth needed grows with sequence length for a non-solvable group like S₅, compared with a solvable one? The lower bound is conditional, so it would be nice to see the separation show up in training.",
        "sample": true
      },
      {
        "id": "2026-12-11-swhitfield",
        "name": "Sam Whitfield",
        "github": "swhitfield",
        "date": "2026-12-11",
        "body": "Related: \"The Illusion of State in State-Space Models\" (Merrill, Petty and Sabharwal, 2024) makes the same TC⁰ argument for state-space models and tests state tracking on permutation groups.",
        "replyTo": "2026-12-08-fandersson",
        "sample": true
      },
      {
        "id": "2026-12-19-0021-tlindqvist",
        "name": "theo",
        "github": "tlindqvist",
        "date": "2026-12-19",
        "body": "Revisiting this one for our reading group, and it holds up really well 🙂 https://arxiv.org/abs/2210.10749\n\nThe headline: a transformer can simulate a semiautomaton for T steps with far fewer than T layers. O(log T) layers always suffice, and for solvable semiautomata a constant number does, using the Krohn–Rhodes decomposition. Has anyone gone through the Krohn–Rhodes construction in detail? It feels a lot more usable than the older \"transformers can simulate anything, given enough layers\" kind of result. Thanks!",
        "time": "00:21",
        "sample": true
      },
      {
        "id": "2026-12-19-0045-trivera",
        "name": "Tomás Rivera",
        "github": "trivera",
        "date": "2026-12-19",
        "body": "Happy to talk about it! Just for the record, though, the deep ideas here are older than the paper.\n\nKrohn–Rhodes is from 1965. And Barrington's theorem (1989) is what makes the solvable/non-solvable split matter: the word problem for S5 is already NC¹-complete. Constant-depth transformers, under the usual precision assumptions, sit inside TC⁰, so a constant-depth construction for every semiautomaton would mean TC⁰ = NC¹.\n\nWhat the paper adds is connecting that theory to what gradient descent actually finds, which for me is the exciting part.",
        "time": "00:45",
        "replyTo": "2026-12-19-0021-tlindqvist",
        "sample": true,
        "thanks": [
          {
            "github": "tlindqvist",
            "date": "2026-12-19",
            "name": "theo"
          },
          {
            "github": "swhitfield",
            "date": "2026-12-21",
            "name": "Sam Whitfield"
          }
        ]
      },
      {
        "id": "2026-12-20-0121-hsato",
        "name": "Hana Sato",
        "github": "hsato",
        "date": "2026-12-20",
        "body": "I second @trivera here. The algebra did the heavy lifting decades ago, and it's worth reading the paper with that lineage in mind. I'd add that their point about learned shortcuts being brittle out of distribution is the empirical side of the same story.\n\nIf anyone wants the circuit-complexity background, the survey on this site is a good place to start.",
        "time": "01:21",
        "replyTo": "2026-12-19-0045-trivera",
        "sample": true
      }
    ]
  },
  "community": {
    "goal": {
      "title": "January goal",
      "text": "Help us reach 50 comments by the end of January.",
      "target": 50,
      "start": "2026-12-19",
      "deadline": "2027-01-31",
      "current": 34
    },
    "papers": {
      "non-uniform-language-identification": 5,
      "songmae": 5,
      "transformer-cookbook": 12,
      "attention-with-markov": 5,
      "formal-languages-survey": 21,
      "transformers-learn-shortcuts": 7,
      "regular-constrained-crfs": 6,
      "thinking-like-transformers": 6
    },
    "recent": [
      {
        "paper": "transformer-cookbook",
        "id": "2026-12-26-1610-swhitfield",
        "github": "swhitfield",
        "name": "Sam Whitfield",
        "date": "2026-12-26"
      },
      {
        "paper": "transformer-cookbook",
        "id": "2026-12-26-1544-hsato",
        "github": "hsato",
        "name": "Hana Sato",
        "date": "2026-12-26"
      },
      {
        "paper": "transformer-cookbook",
        "id": "2026-12-26-1320-trivera",
        "github": "trivera",
        "name": "Tomás Rivera",
        "date": "2026-12-26"
      },
      {
        "paper": "transformer-cookbook",
        "id": "2026-12-26-1305-nhaddad",
        "github": "nhaddad",
        "name": "Noor Haddad",
        "date": "2026-12-26"
      },
      {
        "paper": "transformer-cookbook",
        "id": "2026-12-26-1231-trivera",
        "github": "trivera",
        "name": "Tomás Rivera",
        "date": "2026-12-26"
      },
      {
        "paper": "transformer-cookbook",
        "id": "2026-12-26-1158-swhitfield",
        "github": "swhitfield",
        "name": "Sam Whitfield",
        "date": "2026-12-26"
      }
    ],
    "people": {
      "quietlemma": {
        "github": "quietlemma",
        "comments": [
          {
            "paper": "regular-constrained-crfs",
            "id": "2026-12-24-quietlemma",
            "name": "quietlemma",
            "date": "2026-12-24",
            "body": "Credit to the authors for posting the 2023 correction publicly and updating the arXiv version. I wish more papers did this.",
            "sample": true
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-23-1053-quietlemma",
            "name": "quietlemma",
            "date": "2026-12-23",
            "body": "Why stop at sign versus margin? There seems to be a whole spectrum: constant margin, 1/poly(n) margin, 2^(-poly(n)) margin. I'd guess each could give a different class, the same way precision does. Is there a paper that lines those up?",
            "time": "10:53",
            "replyTo": "2026-12-22-0602-pnatarajan",
            "sample": true,
            "replyToName": "Priya Natarajan"
          },
          {
            "paper": "thinking-like-transformers",
            "id": "2026-12-09-quietlemma",
            "name": "quietlemma",
            "date": "2026-12-09",
            "body": "Is there a characterization of exactly which languages RASP programs recognize? Without limits on precision and on the element-wise functions, it seems like it could be very large.",
            "sample": true
          },
          {
            "paper": "attention-with-markov",
            "id": "2026-12-03-quietlemma",
            "name": "quietlemma",
            "date": "2026-12-03",
            "body": "It's rare to see a loss-landscape result this explicit. Restricting to binary first-order chains makes the global minimum (the bigram predictor) and the bad local minimum (the unigram predictor) easy to state.",
            "sample": true
          }
        ],
        "badges": [
          {
            "id": "conversation",
            "count": 2
          },
          {
            "id": "opened",
            "count": 1
          },
          {
            "id": "wide-reader",
            "count": 1
          }
        ],
        "name": "quietlemma",
        "homepage": "",
        "about": "",
        "hasProfile": false,
        "sample": true,
        "firstActive": "2026-12-03",
        "lastActive": "2026-12-24",
        "stats": {
          "comments": 4,
          "replies": 1,
          "papers": 4,
          "thanksReceived": 0,
          "thanksGiven": 1
        }
      },
      "pnatarajan": {
        "github": "pnatarajan",
        "comments": [
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-23-1621-pnatarajan",
            "name": "Priya Natarajan",
            "date": "2026-12-23",
            "body": "That's exactly the right question, and I don't know of one. If anyone does, please post it here. Either way, I'll add it to the cheat sheet as an open question.",
            "time": "16:21",
            "replyTo": "2026-12-23-1053-quietlemma",
            "sample": true,
            "replyToName": "quietlemma"
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-23-0751-pnatarajan",
            "name": "Priya Natarajan",
            "date": "2026-12-23",
            "body": "Fixed precision means the number of bits doesn't grow with the input: think 32 bits, forever. O(log n) precision means the number of bits can grow, slowly, with the input length n. In circuit terms, each number is a bundle of wires, and with log precision the bundles get wider as inputs get longer.\n\nThat matters because with about log n bits you can write down any count up to n exactly, so averaging attention can count. With a fixed number of bits, once n is large enough, 1/n rounds to zero and counting breaks.",
            "time": "07:51",
            "replyTo": "2026-12-23-0735-nhaddad",
            "sample": true,
            "thanks": [
              {
                "github": "nhaddad",
                "date": "2026-12-23",
                "name": "Noor Haddad"
              }
            ],
            "replyToName": "Noor Haddad"
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-22-1603-pnatarajan",
            "name": "Priya Natarajan",
            "date": "2026-12-22",
            "body": "Right, I meant uniform. Thanks, that's a useful sanity check.",
            "time": "16:03",
            "replyTo": "2026-12-22-1549-rabebe",
            "sample": true,
            "replyToName": "Ruth Abebe"
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-22-1442-pnatarajan",
            "name": "Priya Natarajan",
            "date": "2026-12-22",
            "body": "Oh, that's a good point. So the rounding can do real work, not just add noise?",
            "time": "14:42",
            "replyTo": "2026-12-22-1425-mokafor",
            "sample": true,
            "replyToName": "Mira Okafor"
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-22-0602-pnatarajan",
            "name": "Priya Natarajan",
            "date": "2026-12-22",
            "body": "I wasn't sure where to post this, but this page seems right, since I could use some help.\n\nI reread the survey this week and finally understood something that had bugged me for a while: how PARITY can be both impossible and possible for transformers. Here's the longer version. It starts with perceptrons and ends with a question about what \"recognize\" should mean. 🧵\n\n**The impossibility results**\nHahn (2020) https://arxiv.org/abs/1906.06755 showed two things. With hard attention, a transformer can't recognize PARITY. With softmax attention, changing one input symbol changes the output by only O(1/n), so the model can't stay confidently right as inputs get longer. Hao, Angluin & Frank (2022) https://arxiv.org/abs/2204.06618 then put unique-hard-attention transformers inside AC⁰, and PARITY is famously not in AC⁰ (Furst, Saxe & Sipser 1984; Ajtai 1983).\n\n(Fun fact: parity was also the hard example in Minsky & Papert's Perceptrons, back in 1969.)\n\n**The possibility result**\nChiang & Cholak (2022) https://arxiv.org/abs/2202.12172 built a softmax transformer that does recognize PARITY, at every length. No contradiction with Hahn: the gap between its accept and reject outputs shrinks as n grows, just as the O(1/n) bound predicts. Adding layer normalization brings the gap back up to a constant, and layer norm is exactly the kind of component the bound doesn't cover.\n\n**So what actually differs?**\nThe survey's point, as I read it, is that results disagree because their assumptions do. For PARITY I count three:\n• attention: unique hard, average hard, or softmax\n• precision: fixed, O(log n), or unbounded\n• acceptance: does the output only need the right sign, or a margin that stays bounded away from 0?\nHahn's softmax result is about the third one, and Chiang & Cholak meet it only with layer norm.\n\n**Where I'd like help**\n(1) Is there a clean statement that softmax attention, with a constant margin and no layer norm, can't do PARITY at O(log n) precision? The O(1/n) argument handles exact arithmetic, but I'm not sure it survives rounding.\n(2) Merrill & Sabharwal (2023) https://arxiv.org/abs/2207.00729 put log-precision transformers in uniform TC⁰, and PARITY is in TC⁰, so the upper bound doesn't rule it out either. Is anything known in the other direction, i.e. a TC⁰ language that log-precision transformers provably can't recognize?\n\nFeedback very welcome. If this holds up, I'll turn it into a one-page cheat sheet for the reading group.",
            "time": "06:02",
            "featured": "Lays out why results about the same language disagree, then asks precise questions.",
            "sample": true,
            "thanks": [
              {
                "github": "nhaddad",
                "date": "2026-12-23",
                "name": "Noor Haddad"
              },
              {
                "github": "quietlemma",
                "date": "2026-12-23",
                "name": "quietlemma"
              },
              {
                "github": "tlindqvist",
                "date": "2026-12-24",
                "name": "theo"
              }
            ]
          },
          {
            "paper": "non-uniform-language-identification",
            "id": "2026-12-19-pnatarajan",
            "name": "Priya Natarajan",
            "date": "2026-12-19",
            "body": "If repeats counted, an adversary could repeat one string indefinitely, and no finite bound in time steps would hold for any interesting collection. Counting distinct strings is what makes the bound meaningful.",
            "replyTo": "2026-12-18-trivera",
            "sample": true,
            "replyToName": "Tomás Rivera"
          },
          {
            "paper": "regular-constrained-crfs",
            "id": "2026-12-18-pnatarajan",
            "name": "Priya Natarajan",
            "date": "2026-12-18",
            "body": "Has anyone put a RegCCRF output layer on a transformer encoder for a formal-language task? Bounded-depth Dyck or parity would be natural, since both are regular. The constraint guarantees well-formed outputs, but I'm more curious whether constrained training changes what the encoder learns, compared with constraining only at decoding. The synthetic experiments in Section 6 look like a good starting point.",
            "sample": true
          },
          {
            "paper": "songmae",
            "id": "2026-12-09-pnatarajan",
            "name": "Priya Natarajan",
            "date": "2026-12-09",
            "body": "The point that encoders borrowed from speech use time steps too coarse for syllables is well taken. Working at 2 ms resolution is a design choice I'd like to see in other bioacoustics work.",
            "sample": true
          },
          {
            "paper": "attention-with-markov",
            "id": "2026-12-06-pnatarajan",
            "name": "Priya Natarajan",
            "date": "2026-12-06",
            "body": "Does the bad local minimum survive without weight tying between the embedding and output layers? I remember tying being part of the condition.",
            "sample": true
          },
          {
            "paper": "transformers-learn-shortcuts",
            "id": "2026-12-03-pnatarajan",
            "name": "Priya Natarajan",
            "date": "2026-12-03",
            "body": "Bringing Krohn–Rhodes theory into this area was a great move. Splitting semiautomata into solvable and non-solvable gives a clean prediction: constant depth suffices for the first, while the second needs depth that grows with the sequence length unless TC⁰ = NC¹.",
            "sample": true
          }
        ],
        "badges": [
          {
            "id": "appreciated",
            "count": 1
          },
          {
            "id": "conversation",
            "count": 11
          },
          {
            "id": "featured",
            "count": 1
          },
          {
            "id": "opened",
            "count": 1
          },
          {
            "id": "welcome",
            "count": 1
          },
          {
            "id": "wide-reader",
            "count": 1
          }
        ],
        "name": "Priya Natarajan",
        "homepage": "",
        "about": "",
        "hasProfile": false,
        "sample": true,
        "firstActive": "2026-12-03",
        "lastActive": "2026-12-23",
        "stats": {
          "comments": 10,
          "replies": 5,
          "papers": 6,
          "thanksReceived": 4,
          "thanksGiven": 2
        }
      },
      "trivera": {
        "github": "trivera",
        "comments": [
          {
            "paper": "transformer-cookbook",
            "id": "2026-12-26-1320-trivera",
            "name": "Tomás Rivera",
            "date": "2026-12-26",
            "body": "Not naive at all! They're cousins rather than the same thing. Here it's the size of a weight; over there it's a number of bits. They meet in the middle, though: a scale of n log n takes only about log n bits to write down, so this fix stays within log precision.",
            "time": "13:20",
            "replyTo": "2026-12-26-1305-nhaddad",
            "sample": true,
            "replyToName": "Noor Haddad"
          },
          {
            "paper": "transformer-cookbook",
            "id": "2026-12-26-1231-trivera",
            "name": "Tomás Rivera",
            "date": "2026-12-26",
            "body": "n log n is right for your setup. To put all but ε of the attention on the one position that matters, its score has to beat each of the other n − 1 by about log(n/ε). Your raw scores can differ by as little as 1/n, because the prefix values are divided by i, so the scale has to be about n · log(n/ε).\n\nIf the raw gap were a constant, log n alone would do.",
            "time": "12:31",
            "replyTo": "2026-12-26-1158-swhitfield",
            "sample": true,
            "thanks": [
              {
                "github": "nhaddad",
                "date": "2026-12-26",
                "name": "Noor Haddad"
              },
              {
                "github": "swhitfield",
                "date": "2026-12-26",
                "name": "Sam Whitfield"
              }
            ],
            "replyToName": "Sam Whitfield"
          },
          {
            "paper": "transformers-learn-shortcuts",
            "id": "2026-12-19-0045-trivera",
            "name": "Tomás Rivera",
            "date": "2026-12-19",
            "body": "Happy to talk about it! Just for the record, though, the deep ideas here are older than the paper.\n\nKrohn–Rhodes is from 1965. And Barrington's theorem (1989) is what makes the solvable/non-solvable split matter: the word problem for S5 is already NC¹-complete. Constant-depth transformers, under the usual precision assumptions, sit inside TC⁰, so a constant-depth construction for every semiautomaton would mean TC⁰ = NC¹.\n\nWhat the paper adds is connecting that theory to what gradient descent actually finds, which for me is the exciting part.",
            "time": "00:45",
            "replyTo": "2026-12-19-0021-tlindqvist",
            "sample": true,
            "thanks": [
              {
                "github": "tlindqvist",
                "date": "2026-12-19",
                "name": "theo"
              },
              {
                "github": "swhitfield",
                "date": "2026-12-21",
                "name": "Sam Whitfield"
              }
            ],
            "replyToName": "theo"
          },
          {
            "paper": "non-uniform-language-identification",
            "id": "2026-12-18-trivera",
            "name": "Tomás Rivera",
            "date": "2026-12-18",
            "body": "Why count distinct examples rather than time steps?",
            "sample": true
          },
          {
            "paper": "regular-constrained-crfs",
            "id": "2026-12-16-trivera",
            "name": "Tomás Rivera",
            "date": "2026-12-16",
            "body": "That's how I read it too. With an unambiguous automaton each string in the language has exactly one accepting path, so path and string probabilities coincide. A DFA always qualifies, but determinizing can blow up the number of states. Since the tags are edges, inference is roughly quadratic in the number of edges, which reviewer ephA also points out. Constraints like \"at most k spans of each type\" get expensive quickly.",
            "replyTo": "2026-12-14-mokafor",
            "sample": true,
            "thanks": [
              {
                "github": "mokafor",
                "date": "2026-12-17",
                "name": "Mira Okafor"
              }
            ],
            "replyToName": "Mira Okafor"
          },
          {
            "paper": "attention-with-markov",
            "id": "2026-12-07-trivera",
            "name": "Tomás Rivera",
            "date": "2026-12-07",
            "body": "As I read it, tying is part of the condition, together with the chain's switching probabilities summing to more than 1. Worth checking against the theorem statement, though.",
            "replyTo": "2026-12-06-pnatarajan",
            "sample": true,
            "replyToName": "Priya Natarajan"
          },
          {
            "paper": "transformers-learn-shortcuts",
            "id": "2026-12-06-trivera",
            "name": "Tomás Rivera",
            "date": "2026-12-06",
            "body": "The constructions show that shallow solutions exist. The experiments show that gradient descent finds solutions that work in distribution but break when the input statistics change. Those are different claims, and the title blurs them. I'm not convinced we know the trained networks implement anything like the constructed shortcuts.",
            "featured": "Separates what the constructions prove from what the experiments show.",
            "sample": true,
            "thanks": [
              {
                "github": "pnatarajan",
                "date": "2026-12-07",
                "name": "Priya Natarajan"
              }
            ]
          }
        ],
        "badges": [
          {
            "id": "appreciated",
            "count": 1
          },
          {
            "id": "conversation",
            "count": 3
          },
          {
            "id": "featured",
            "count": 1
          },
          {
            "id": "welcome",
            "count": 1
          },
          {
            "id": "wide-reader",
            "count": 1
          }
        ],
        "name": "Tomás Rivera",
        "homepage": "",
        "about": "",
        "hasProfile": false,
        "sample": true,
        "firstActive": "2026-12-06",
        "lastActive": "2026-12-26",
        "stats": {
          "comments": 7,
          "replies": 5,
          "papers": 5,
          "thanksReceived": 6,
          "thanksGiven": 1
        }
      },
      "swhitfield": {
        "github": "swhitfield",
        "comments": [
          {
            "paper": "transformer-cookbook",
            "id": "2026-12-26-1610-swhitfield",
            "name": "Sam Whitfield",
            "date": "2026-12-26",
            "body": "Sure, I'll clean it up and post a link here this week 🙂",
            "time": "16:10",
            "replyTo": "2026-12-26-1544-hsato",
            "sample": true,
            "replyToName": "Hana Sato"
          },
          {
            "paper": "transformer-cookbook",
            "id": "2026-12-26-1158-swhitfield",
            "name": "Sam Whitfield",
            "date": "2026-12-26",
            "body": "@fandersson that was it!! I tried log n first, which helped but wasn't enough. n log n works on everything I've tried, up to length 5000. Is that the right rate, or did I get lucky?",
            "time": "11:58",
            "replyTo": "2026-12-26-1040-fandersson",
            "sample": true,
            "replyToName": "Felix Andersson"
          },
          {
            "paper": "transformer-cookbook",
            "id": "2026-12-26-1002-swhitfield",
            "name": "Sam Whitfield",
            "date": "2026-12-26",
            "body": "I wasn't sure where to post this, but I'm stuck and could use a hand.\n\nI'm hand-building the balanced-brackets recipe in PyTorch, with ordinary softmax attention in place of hard attention. It works on short strings, but somewhere past length 200 it starts accepting strings that aren't balanced, like ones where a prefix dips below zero and then recovers. What am I doing wrong?\n\nMy setup:\n• layer 1: uniform causal attention to get (#open − #close) / i at each position i\n• layer 2: attend to the position with the most negative prefix value, and check that it's ≥ 0\n• output: accept if layer 2 passes and the final value is 0",
            "time": "10:02",
            "sample": true
          },
          {
            "paper": "non-uniform-language-identification",
            "id": "2026-12-21-swhitfield",
            "name": "Sam Whitfield",
            "date": "2026-12-21",
            "body": "The trace-coloring result is striking: coloring each prefix of each example with one of two colors makes every countable collection of infinite languages non-uniformly identifiable. The authors motivate it with chain-of-thought traces. Is the coloring rule carrying so much information that the result is closer to being told the answer?",
            "sample": true
          },
          {
            "paper": "regular-constrained-crfs",
            "id": "2026-12-20-swhitfield",
            "name": "Sam Whitfield",
            "date": "2026-12-20",
            "body": "I'd be interested in this too. If you compare against their numbers, note the authors' 2023 post below: a bug in their inference code had lowered the reported scores, and the updated arXiv version has the corrected results.",
            "replyTo": "2026-12-18-pnatarajan",
            "sample": true,
            "replyToName": "Priya Natarajan"
          },
          {
            "paper": "songmae",
            "id": "2026-12-20-swhitfield",
            "name": "Sam Whitfield",
            "date": "2026-12-20",
            "body": "A later bioRxiv preprint on bird vocalization detection uses SongMAE as the student in a distillation setup with a vision-language teacher. It's useful for seeing how the encoder does on detection outside the authors' own benchmarks.",
            "sample": true
          },
          {
            "paper": "attention-with-markov",
            "id": "2026-12-13-swhitfield",
            "name": "Sam Whitfield",
            "date": "2026-12-13",
            "body": "Related: \"The Evolution of Statistical Induction Heads\" (Edelman et al., 2024) studies in-context learning of Markov chains. Models there also pass through a unigram stage before learning bigram statistics.",
            "sample": true
          },
          {
            "paper": "transformers-learn-shortcuts",
            "id": "2026-12-11-swhitfield",
            "name": "Sam Whitfield",
            "date": "2026-12-11",
            "body": "Related: \"The Illusion of State in State-Space Models\" (Merrill, Petty and Sabharwal, 2024) makes the same TC⁰ argument for state-space models and tests state tracking on permutation groups.",
            "replyTo": "2026-12-08-fandersson",
            "sample": true,
            "replyToName": "Felix Andersson"
          }
        ],
        "badges": [
          {
            "id": "conversation",
            "count": 3
          },
          {
            "id": "wide-reader",
            "count": 1
          }
        ],
        "name": "Sam Whitfield",
        "homepage": "",
        "about": "",
        "hasProfile": false,
        "sample": true,
        "firstActive": "2026-12-11",
        "lastActive": "2026-12-26",
        "stats": {
          "comments": 8,
          "replies": 4,
          "papers": 6,
          "thanksReceived": 0,
          "thanksGiven": 4
        }
      },
      "rabebe": {
        "github": "rabebe",
        "comments": [
          {
            "paper": "non-uniform-language-identification",
            "id": "2026-12-23-rabebe",
            "name": "Ruth Abebe",
            "date": "2026-12-23",
            "body": "The theorems are clean, but the LLM motivation feels loose. The guarantees are worst case over every order of presentation, which is far from how training data arrive. I'd like a discussion of what changes if examples are drawn at random.",
            "sample": true
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-22-1549-rabebe",
            "name": "Ruth Abebe",
            "date": "2026-12-22",
            "body": "On (2), careful about which TC⁰. Against non-uniform TC⁰ the separation is easy: a transformer with fixed rational weights decides a decidable language, while non-uniform TC⁰ contains undecidable unary languages. Against uniform TC⁰ I don't know of a clean separation, but I might be behind. The literature moves fast.",
            "time": "15:49",
            "replyTo": "2026-12-22-0602-pnatarajan",
            "sample": true,
            "replyToName": "Priya Natarajan"
          },
          {
            "paper": "regular-constrained-crfs",
            "id": "2026-12-22-rabebe",
            "name": "Ruth Abebe",
            "date": "2026-12-22",
            "body": "The gain on semantic role labeling is modest. I'd like to know how often the unconstrained model's outputs violate the constraints at all. If violations are rare, constrained decoding can only help a little, and the interesting question becomes when constrained training helps.",
            "sample": true
          },
          {
            "paper": "attention-with-markov",
            "id": "2026-12-16-rabebe",
            "name": "Ruth Abebe",
            "date": "2026-12-16",
            "body": "The setting is very narrow. I'd like to know whether the landscape picture holds for larger state spaces or higher-order chains, or whether it is specific to the binary case.",
            "sample": true
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-01-rabebe",
            "name": "Ruth Abebe",
            "date": "2026-12-01",
            "body": "The tables organized by attention type, precision and position encoding saved me weeks when I started reading this literature. The survey makes it obvious why two papers can seem to contradict each other.",
            "sample": true
          }
        ],
        "badges": [
          {
            "id": "conversation",
            "count": 1
          },
          {
            "id": "opened",
            "count": 1
          },
          {
            "id": "wide-reader",
            "count": 1
          }
        ],
        "name": "Ruth Abebe",
        "homepage": "",
        "about": "",
        "hasProfile": false,
        "sample": true,
        "firstActive": "2026-12-01",
        "lastActive": "2026-12-23",
        "stats": {
          "comments": 5,
          "replies": 1,
          "papers": 4,
          "thanksReceived": 0,
          "thanksGiven": 1
        }
      },
      "jmbeki": {
        "github": "jmbeki",
        "comments": [
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-22-1326-jmbeki",
            "name": "Jonah Mbeki",
            "date": "2026-12-22",
            "body": "Re the fun fact: Perceptrons is also often blamed for cooling interest in neural networks for years, so parity has a long history of ruining everyone's day 🙂",
            "time": "13:26",
            "replyTo": "2026-12-22-0602-pnatarajan",
            "sample": true,
            "replyToName": "Priya Natarajan"
          },
          {
            "paper": "transformer-cookbook",
            "id": "2026-12-08-jmbeki",
            "name": "Jonah Mbeki",
            "date": "2026-12-08",
            "body": "How do the recipes deal with layer normalization? Several constructions in earlier papers break once layer norm is added, so I'd like to know which recipes survive it as written.",
            "sample": true
          },
          {
            "paper": "thinking-like-transformers",
            "id": "2026-12-07-jmbeki",
            "name": "Jonah Mbeki",
            "date": "2026-12-07",
            "body": "If you want to run RASP programs as actual weights, Tracr (Lindner et al., 2023) compiles a variant of RASP into transformer parameters. The compiled models are useful as ground truth for interpretability methods.",
            "sample": true,
            "thanks": [
              {
                "github": "hsato",
                "date": "2026-12-08",
                "name": "Hana Sato"
              },
              {
                "github": "fandersson",
                "date": "2026-12-09",
                "name": "Felix Andersson"
              }
            ]
          },
          {
            "paper": "songmae",
            "id": "2026-12-06-jmbeki",
            "name": "Jonah Mbeki",
            "date": "2026-12-06",
            "body": "What is the connection to formal languages here? I'm curious why this is in the archive.",
            "sample": true
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-04-jmbeki",
            "name": "Jonah Mbeki",
            "date": "2026-12-04",
            "body": "Newcomer question: what is the practical difference between unique hard attention, average hard attention and softmax attention?",
            "sample": true
          }
        ],
        "badges": [
          {
            "id": "conversation",
            "count": 2
          },
          {
            "id": "opened",
            "count": 1
          },
          {
            "id": "wide-reader",
            "count": 1
          }
        ],
        "name": "Jonah Mbeki",
        "homepage": "",
        "about": "",
        "hasProfile": false,
        "sample": true,
        "firstActive": "2026-12-04",
        "lastActive": "2026-12-22",
        "stats": {
          "comments": 5,
          "replies": 1,
          "papers": 4,
          "thanksReceived": 2,
          "thanksGiven": 2
        }
      },
      "mokafor": {
        "github": "mokafor",
        "comments": [
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-23-0851-mokafor",
            "name": "Mira Okafor",
            "date": "2026-12-23",
            "body": "Pretty much! Attention averages over the input, which gives you k/n, the fraction of 1s. Telling k/n from (k+1)/n means resolving a difference of 1/n, and that takes about log n bits.",
            "time": "08:51",
            "replyTo": "2026-12-23-0820-nhaddad",
            "sample": true,
            "replyToName": "Noor Haddad"
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-22-1532-mokafor",
            "name": "Mira Okafor",
            "date": "2026-12-22",
            "body": "Yes. With enough steps you can build something that behaves like hard attention. That's also why the survey treats precision as its own assumption rather than an implementation detail.",
            "time": "15:32",
            "replyTo": "2026-12-22-1442-pnatarajan",
            "sample": true,
            "replyToName": "Priya Natarajan"
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-22-1425-mokafor",
            "name": "Mira Okafor",
            "date": "2026-12-22",
            "body": "On (1): I don't think it carries over for free. Hahn's argument uses the fact that the exact model is Lipschitz: nudge one input, and the output moves a little. Once you round to O(log n) bits at every layer, the model isn't Lipschitz anymore. Rounding is a step function, and steps are what hard attention is made of.\n\nSo the clean version of the statement is about the exact real-valued model. For the rounded one, I'd want to see an actual proof before believing either answer.",
            "time": "14:25",
            "replyTo": "2026-12-22-0602-pnatarajan",
            "sample": true,
            "thanks": [
              {
                "github": "pnatarajan",
                "date": "2026-12-22",
                "name": "Priya Natarajan"
              }
            ],
            "replyToName": "Priya Natarajan"
          },
          {
            "paper": "transformer-cookbook",
            "id": "2026-12-18-mokafor",
            "name": "Mira Okafor",
            "date": "2026-12-18",
            "body": "This pairs well with Thinking Like Transformers on this site. Many recipes have a natural RASP counterpart, and compiling them with Tracr would be a nice exercise for a reading group.",
            "sample": true
          },
          {
            "paper": "non-uniform-language-identification",
            "id": "2026-12-17-mokafor",
            "name": "Mira Okafor",
            "date": "2026-12-17",
            "body": "A summary for anyone who hasn't read it yet. In Gold's model, the learner only has to be right eventually. Non-uniform identification asks for a bound d*(L) for each target: after seeing d*(L) distinct strings of L, in any order, the learner is right. The even numbers and all natural numbers are identifiable in the limit but not non-uniformly, since an adversary can show you as many even numbers as it likes before an odd one. The main theorem says a collection is non-uniformly identifiable exactly when any two languages in it have finite intersection and, for each language, its proper sublanguages in the collection have bounded size.",
            "sample": true,
            "thanks": [
              {
                "github": "trivera",
                "date": "2026-12-18",
                "name": "Tomás Rivera"
              },
              {
                "github": "swhitfield",
                "date": "2026-12-21",
                "name": "Sam Whitfield"
              }
            ]
          },
          {
            "paper": "regular-constrained-crfs",
            "id": "2026-12-14-mokafor",
            "name": "Mira Okafor",
            "date": "2026-12-14",
            "body": "For FLaNN folks, a nice way to read the construction: a plain linear-chain CRF can put positive probability on every label sequence that avoids forbidden bigrams, so its support is a local language. Using automaton edges as tags is the classic trick that every regular language is the image of a local language under a letter-to-letter map (Medvedev). So a RegCCRF is a CRF over a local language, followed by a projection.\n\nOne question: if two accepting paths spell the same label string, the string's probability is a sum over paths, and the best path need not be the best string. Is that why the claim that finding the best path is the same as finding the best string (point 2 in reviewer 82Jb's summary) needs an unambiguous automaton?",
            "sample": true
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-05-mokafor",
            "name": "Mira Okafor",
            "date": "2026-12-05",
            "body": "Unique hard attention puts all its weight on one position with the highest score. Average hard attention spreads it evenly over all positions tied for the highest score. Softmax weights every position. The difference matters: averaging lets a model count, so it can recognize majority, while unique hard attention stays within AC⁰. With logarithmic precision, softmax transformers are in TC⁰.",
            "replyTo": "2026-12-04-jmbeki",
            "featured": "A clear, patient answer to a newcomer’s question.",
            "sample": true,
            "thanks": [
              {
                "github": "jmbeki",
                "date": "2026-12-05",
                "name": "Jonah Mbeki"
              },
              {
                "github": "rabebe",
                "date": "2026-12-08",
                "name": "Ruth Abebe"
              },
              {
                "github": "hsato",
                "date": "2026-12-12",
                "name": "Hana Sato"
              }
            ],
            "replyToName": "Jonah Mbeki"
          },
          {
            "paper": "thinking-like-transformers",
            "id": "2026-12-05-mokafor",
            "name": "Mira Okafor",
            "date": "2026-12-05",
            "body": "Agreed, especially on precision. The survey on this site is a good map of which of these assumptions change the expressivity results.",
            "replyTo": "2026-12-04-fandersson",
            "sample": true,
            "replyToName": "Felix Andersson"
          }
        ],
        "badges": [
          {
            "id": "appreciated",
            "count": 1
          },
          {
            "id": "conversation",
            "count": 3
          },
          {
            "id": "featured",
            "count": 1
          },
          {
            "id": "opened",
            "count": 2
          },
          {
            "id": "welcome",
            "count": 2
          },
          {
            "id": "wide-reader",
            "count": 1
          }
        ],
        "name": "Mira Okafor",
        "homepage": "",
        "about": "",
        "hasProfile": false,
        "sample": true,
        "firstActive": "2026-12-05",
        "lastActive": "2026-12-23",
        "stats": {
          "comments": 8,
          "replies": 5,
          "papers": 5,
          "thanksReceived": 6,
          "thanksGiven": 1
        }
      },
      "hsato": {
        "github": "hsato",
        "comments": [
          {
            "paper": "transformer-cookbook",
            "id": "2026-12-26-1544-hsato",
            "name": "Hana Sato",
            "date": "2026-12-26",
            "body": "Would you be up for posting the notebook? The broken and fixed versions side by side would make a great exercise for the reading group.",
            "time": "15:44",
            "replyTo": "2026-12-26-1002-swhitfield",
            "sample": true,
            "replyToName": "Sam Whitfield"
          },
          {
            "paper": "transformers-learn-shortcuts",
            "id": "2026-12-20-0121-hsato",
            "name": "Hana Sato",
            "date": "2026-12-20",
            "body": "I second @trivera here. The algebra did the heavy lifting decades ago, and it's worth reading the paper with that lineage in mind. I'd add that their point about learned shortcuts being brittle out of distribution is the empirical side of the same story.\n\nIf anyone wants the circuit-complexity background, the survey on this site is a good place to start.",
            "time": "01:21",
            "replyTo": "2026-12-19-0045-trivera",
            "sample": true,
            "replyToName": "Tomás Rivera"
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-12-hsato",
            "name": "Hana Sato",
            "date": "2026-12-12",
            "body": "There has been a lot of progress since the survey, including exact characterizations such as masked unique hard attention and the star-free languages, and the C-RASP results on counting. A FLiKi page tracking which entries in the tables have since been settled would be great.",
            "sample": true
          },
          {
            "paper": "thinking-like-transformers",
            "id": "2026-12-10-hsato",
            "name": "Hana Sato",
            "date": "2026-12-10",
            "body": "Not for full RASP, as far as I know. The exact results are for restricted versions: B-RASP, which corresponds to masked hard-attention transformers and recognizes exactly the star-free languages, and C-RASP, which adds counting.",
            "replyTo": "2026-12-09-quietlemma",
            "sample": true,
            "replyToName": "quietlemma"
          },
          {
            "paper": "songmae",
            "id": "2026-12-07-hsato",
            "name": "Hana Sato",
            "date": "2026-12-07",
            "body": "Birdsong syntax has a long history of finite-state and Markov models, especially for Bengalese finch song. Those analyses start from a sequence of syllable labels, so an encoder that segments and classifies syllables well sits upstream of the grammar questions we care about.",
            "replyTo": "2026-12-06-jmbeki",
            "sample": true,
            "thanks": [
              {
                "github": "jmbeki",
                "date": "2026-12-07",
                "name": "Jonah Mbeki"
              }
            ],
            "replyToName": "Jonah Mbeki"
          },
          {
            "paper": "thinking-like-transformers",
            "id": "2026-12-02-hsato",
            "name": "Hana Sato",
            "date": "2026-12-02",
            "body": "Still the paper I give new students first. Writing the RASP program before asking whether a model can learn the task changed how I think about layer and head counts. The histogram and sort programs are short enough to trace by hand.",
            "sample": true
          },
          {
            "paper": "transformer-cookbook",
            "id": "2026-12-02-hsato",
            "name": "Hana Sato",
            "date": "2026-12-02",
            "body": "Bookmarked. Having the standard constructions in one place with one notation is a real service, and the worked examples are what I'll point students to.",
            "sample": true
          }
        ],
        "badges": [
          {
            "id": "conversation",
            "count": 1
          },
          {
            "id": "opened",
            "count": 2
          },
          {
            "id": "wide-reader",
            "count": 1
          }
        ],
        "name": "Hana Sato",
        "homepage": "",
        "about": "Interested in expressivity results that come with constructions, and in teaching them. Happy to talk RASP with anyone starting out.",
        "hasProfile": true,
        "sample": true,
        "firstActive": "2026-12-02",
        "lastActive": "2026-12-26",
        "stats": {
          "comments": 7,
          "replies": 4,
          "papers": 5,
          "thanksReceived": 1,
          "thanksGiven": 2
        }
      },
      "fandersson": {
        "github": "fandersson",
        "comments": [
          {
            "paper": "transformer-cookbook",
            "id": "2026-12-26-1040-fandersson",
            "name": "Felix Andersson",
            "date": "2026-12-26",
            "body": "My guess is layer 2. Softmax with a fixed scale doesn't pick out a single position, it averages. If one prefix dips to −1 and the rest are positive, that position gets only a small share of the weight, and the average still comes out ≥ 0. In a long string the bad position gets outvoted.\n\nTry multiplying the layer-2 scores by something that grows with the length. Keep in mind your prefix values are divided by i, so a dip of one bracket is only worth about 1/n.",
            "time": "10:40",
            "replyTo": "2026-12-26-1002-swhitfield",
            "sample": true,
            "thanks": [
              {
                "github": "swhitfield",
                "date": "2026-12-26",
                "name": "Sam Whitfield"
              }
            ],
            "replyToName": "Sam Whitfield"
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-22-1209-fandersson",
            "name": "Felix Andersson",
            "date": "2026-12-22",
            "body": "I haven't read through all of this yet, but I think @mokafor has been thinking about margins for the reading group too.",
            "time": "12:09",
            "replyTo": "2026-12-22-0602-pnatarajan",
            "sample": true,
            "replyToName": "Priya Natarajan"
          },
          {
            "paper": "transformer-cookbook",
            "id": "2026-12-15-fandersson",
            "name": "Felix Andersson",
            "date": "2026-12-15",
            "body": "For each recipe, I'd like a line on the precision and weight magnitudes it needs as the input length grows. Simulating hard attention with softmax usually needs weights that grow with n, and that is often where a construction stops being realistic.",
            "sample": true
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-14-fandersson",
            "name": "Felix Andersson",
            "date": "2026-12-14",
            "body": "I wish the survey said more about learnability. Readers often take \"expressible\" to mean \"will be learned\", and a short section on that gap, even just pointers, would prevent a common misreading.",
            "sample": true
          },
          {
            "paper": "songmae",
            "id": "2026-12-14-fandersson",
            "name": "Felix Andersson",
            "date": "2026-12-14",
            "body": "On a first read I couldn't tell how much of the gain comes from the finer resolution and how much from pretraining on birdsong. Retraining a baseline encoder at the same resolution on the same data would separate the two.",
            "sample": true
          },
          {
            "paper": "transformers-learn-shortcuts",
            "id": "2026-12-08-fandersson",
            "name": "Felix Andersson",
            "date": "2026-12-08",
            "body": "Has anyone measured empirically how the depth needed grows with sequence length for a non-solvable group like S₅, compared with a solvable one? The lower bound is conditional, so it would be nice to see the separation show up in training.",
            "sample": true
          },
          {
            "paper": "thinking-like-transformers",
            "id": "2026-12-04-fandersson",
            "name": "Felix Andersson",
            "date": "2026-12-04",
            "body": "RASP is more generous than a real transformer in ways that matter. Aggregate averages exactly, element-wise operations can be any function, and selector_width hides a construction that needs a beginning-of-sequence token and an MLP. So \"there is a short RASP program\" is weaker evidence that a task is learnable than it looks. RASP-L (Zhou et al., 2023) restricts the language for exactly this reason.",
            "featured": "A fair critique that names the specific assumptions and points to follow-up work.",
            "sample": true
          }
        ],
        "badges": [
          {
            "id": "conversation",
            "count": 3
          },
          {
            "id": "featured",
            "count": 1
          },
          {
            "id": "wide-reader",
            "count": 1
          }
        ],
        "name": "Felix Andersson",
        "homepage": "",
        "about": "",
        "hasProfile": false,
        "sample": true,
        "firstActive": "2026-12-04",
        "lastActive": "2026-12-26",
        "stats": {
          "comments": 7,
          "replies": 2,
          "papers": 5,
          "thanksReceived": 1,
          "thanksGiven": 1
        }
      },
      "nhaddad": {
        "github": "nhaddad",
        "comments": [
          {
            "paper": "transformer-cookbook",
            "id": "2026-12-26-1305-nhaddad",
            "name": "Noor Haddad",
            "date": "2026-12-26",
            "body": "Is this the same log n as in the precision discussion on the survey page? Sorry if that's a naive question",
            "time": "13:05",
            "replyTo": "2026-12-26-1231-trivera",
            "sample": true,
            "replyToName": "Tomás Rivera"
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-23-0902-nhaddad",
            "name": "Noor Haddad",
            "date": "2026-12-23",
            "body": "Ah ok, it's getting clearer 🙂",
            "time": "09:02",
            "replyTo": "2026-12-23-0851-mokafor",
            "sample": true,
            "replyToName": "Mira Okafor"
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-23-0820-nhaddad",
            "name": "Noor Haddad",
            "date": "2026-12-23",
            "body": "So is that why the Chiang & Cholak construction needs more bits as n grows? Because it has to tell k ones from k+1?",
            "time": "08:20",
            "replyTo": "2026-12-23-0751-pnatarajan",
            "sample": true,
            "replyToName": "Priya Natarajan"
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-23-0815-nhaddad",
            "name": "Noor Haddad",
            "date": "2026-12-23",
            "body": "OHH ok, thank you!",
            "time": "08:15",
            "replyTo": "2026-12-23-0751-pnatarajan",
            "sample": true,
            "replyToName": "Priya Natarajan"
          },
          {
            "paper": "formal-languages-survey",
            "id": "2026-12-23-0735-nhaddad",
            "name": "Noor Haddad",
            "date": "2026-12-23",
            "body": "What's the difference between fixed precision and O(log n) precision from the point of view of the circuit?\nJust trying to follow the conversation above",
            "time": "07:35",
            "replyTo": "2026-12-22-0602-pnatarajan",
            "sample": true,
            "replyToName": "Priya Natarajan"
          }
        ],
        "badges": [
          {
            "id": "conversation",
            "count": 3
          }
        ],
        "name": "Noor Haddad",
        "homepage": "",
        "about": "",
        "hasProfile": false,
        "sample": true,
        "firstActive": "2026-12-23",
        "lastActive": "2026-12-26",
        "stats": {
          "comments": 5,
          "replies": 5,
          "papers": 2,
          "thanksReceived": 0,
          "thanksGiven": 3
        }
      },
      "tlindqvist": {
        "github": "tlindqvist",
        "comments": [
          {
            "paper": "transformers-learn-shortcuts",
            "id": "2026-12-19-0021-tlindqvist",
            "name": "theo",
            "date": "2026-12-19",
            "body": "Revisiting this one for our reading group, and it holds up really well 🙂 https://arxiv.org/abs/2210.10749\n\nThe headline: a transformer can simulate a semiautomaton for T steps with far fewer than T layers. O(log T) layers always suffice, and for solvable semiautomata a constant number does, using the Krohn–Rhodes decomposition. Has anyone gone through the Krohn–Rhodes construction in detail? It feels a lot more usable than the older \"transformers can simulate anything, given enough layers\" kind of result. Thanks!",
            "time": "00:21",
            "sample": true
          }
        ],
        "badges": [
          {
            "id": "conversation",
            "count": 1
          }
        ],
        "name": "theo",
        "homepage": "",
        "about": "",
        "hasProfile": false,
        "sample": true,
        "firstActive": "2026-12-19",
        "lastActive": "2026-12-19",
        "stats": {
          "comments": 1,
          "replies": 0,
          "papers": 1,
          "thanksReceived": 0,
          "thanksGiven": 2
        }
      }
    }
  }
};
