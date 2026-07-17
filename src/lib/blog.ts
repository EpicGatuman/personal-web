// Blog posts: short, careful reviews of mathematics papers. Written in English.
// Each post is checked for mathematical correctness before publishing.

export type Section = { h?: string; p: string[] };
export type Post = {
  slug: string;
  title: string;
  area: string;
  date: string; // ISO
  paper: { title: string; authors: string; year: string; venue?: string };
  blurb: string;
  body: Section[];
};

export const posts: Post[] = [
  {
    slug: "de-giorgi-nash-moser",
    title: "Bounded measurable coefficients, and why Hilbert's 19th survived them",
    area: "PDEs / analysis",
    date: "2026-07-16",
    paper: {
      title:
        "Sulla differenziabilità e l'analiticità delle estremali degli integrali multipli regolari",
      authors: "Ennio De Giorgi",
      year: "1957",
    },
    blurb:
      "De Giorgi's theorem: solutions of second-order divergence-form elliptic equations with merely bounded, measurable coefficients are Hölder continuous. A review of the result, the iteration behind it, and why it closed Hilbert's 19th problem.",
    body: [
      {
        p: [
          "Consider a linear elliptic equation in divergence form, div(A(x) grad u) = 0 on a domain of R^n, where the coefficient matrix A(x) is bounded and uniformly elliptic: there are constants 0 < lambda <= Lambda with lambda|xi|^2 <= A(x)xi . xi <= Lambda|xi|^2 for all xi (A is symmetric in the variational setting that motivates the problem, though the regularity theorem does not need this). Crucially, A is only assumed measurable. No continuity is required.",
          "The question De Giorgi answered is whether weak (finite-energy) solutions must nonetheless be regular. If the coefficients were smooth, classical Schauder theory would hand you smoothness for free. With coefficients that can jump wildly from point to point, none of that machinery applies, and it is not obvious that solutions are even continuous.",
        ],
      },
      {
        h: "The theorem",
        p: [
          "De Giorgi proved that any weak solution u in the Sobolev space H^1 is locally Hölder continuous: there is an exponent alpha in (0,1), depending only on the dimension n and the ellipticity ratio Lambda/lambda (not on any modulus of continuity of A), such that u is locally C^{0,alpha}. This is the sharp qualitative statement, and the dependence of alpha on the structural constants alone is what makes it powerful.",
          "The reason this mattered so much: it was the missing step in Hilbert's 19th problem. For a scalar variational problem with a smooth, strictly convex Lagrangian, a minimizer's first derivatives solve, after differentiation, exactly such a divergence-form equation, but with coefficients whose regularity is only as good as what you have already proved about the minimizer. De Giorgi's estimate breaks the circularity: Hölder continuity of the gradient bootstraps, via Schauder theory, up to C-infinity regularity, and when the Lagrangian is itself analytic a further classical step upgrades that to analyticity.",
        ],
      },
      {
        h: "The mechanism",
        p: [
          "The heart of the proof is now called De Giorgi iteration. One works with truncations (u - k)_+ of the solution above increasing levels k, and derives a Caccioppoli (energy) inequality bounding the gradient of each truncation on an inner ball by the truncation itself on an outer ball. Feeding these into Sobolev's inequality yields a nonlinear recursion for the energies at a shrinking sequence of levels and radii. If the initial energy is small enough, the recursion forces the energies to zero, which says the solution's oscillation genuinely decays as you zoom in. Iterating the decay over dyadic scales is precisely Hölder continuity.",
          "What is remarkable is how little the argument uses. It never differentiates the equation and never touches the coefficients beyond the two-sided bound. That robustness is why the same scheme survives into settings the original theorem never mentioned.",
        ],
      },
      {
        h: "Nash, Moser, and after",
        p: [
          "John Nash reached continuity of solutions independently and at essentially the same time, through heat-kernel and entropy estimates for the parabolic version. A few years later Jürgen Moser gave a third route via what is now Moser iteration, extracting a Harnack inequality: nonnegative solutions satisfy sup <= C inf on interior balls, from which Hölder continuity follows. The three approaches are complementary, and 'De Giorgi-Nash-Moser theory' is now a single body of technique.",
          "Its descendants are everywhere. The framework adapts to nonlinear equations of p-Laplacian type, to parabolic problems, and, through the work of Caffarelli and others, to fully nonlinear equations and free-boundary problems. If you have ever seen a regularity result stated with constants depending 'only on ellipticity and dimension', you are looking at De Giorgi's inheritance.",
        ],
      },
    ],
  },
  {
    slug: "neural-tangent-kernel",
    title: "When a wide network is just a kernel machine",
    area: "Mathematical machine learning",
    date: "2026-07-15",
    paper: {
      title:
        "Neural Tangent Kernel: Convergence and Generalization in Neural Networks",
      authors: "Arthur Jacot, Franck Gabriel, Clément Hongler",
      year: "2018",
      venue: "NeurIPS",
    },
    blurb:
      "In the infinite-width limit, gradient descent on a neural network is governed by a fixed kernel, and training collapses to linear regression in function space. A review of the NTK, what it proves, and what it deliberately leaves out.",
    body: [
      {
        p: [
          "Take a fully connected network f(theta, x) with the parameters initialized at random and scaled so that each layer's pre-activations have order-one variance (the 'NTK parametrization', with a 1/sqrt(width) factor per layer). Train it by gradient flow on a least-squares loss. The question is what the training dynamics look like as the widths of the hidden layers go to infinity.",
        ],
      },
      {
        h: "The kernel",
        p: [
          "Define the neural tangent kernel as the inner product of parameter-gradients of the network output: Theta(x, x') = grad_theta f(theta, x) . grad_theta f(theta, x'). For finite width this kernel is random (it depends on the initialization) and it drifts as theta moves during training. The paper's two central claims are about what happens in the limit.",
          "First, at initialization the NTK converges, as width goes to infinity, to a deterministic limiting kernel that depends only on the architecture, the activation, and the chosen initialization variances, not on the particular random draw. Second, in the infinite-width limit and on any fixed finite time horizon, this limiting kernel stays essentially constant during gradient flow. (This was the original sequential-limit statement; later work strengthened it to all-time and simultaneous-limit versions with quantitative finite-width control.) Together these say the network output evolves, to leading order, as f_t evolves by kernel gradient descent against a fixed kernel.",
        ],
      },
      {
        h: "Why that is a strong statement",
        p: [
          "If the kernel is fixed, the learning problem becomes linear in function space. The residual on the training set decays according to the spectrum of the (fixed) kernel Gram matrix, and the trained predictor is exactly the kernel-regression / kernel-ridgeless solution associated with the NTK. A famously non-convex object, a deep network trained by gradient descent, is thereby shown to behave in this regime like a well-understood convex kernel method, which is what lets you say anything rigorous about convergence and generalization.",
          "Mechanically, the constancy of the kernel is the linearization of the network around its initialization: as width grows, each parameter moves an asymptotically negligible amount, the gradient features grad_theta f barely rotate, and the first-order Taylor expansion in the parameters becomes exact in the limit.",
        ],
      },
      {
        h: "What it does not say",
        p: [
          "The NTK limit is the 'lazy' regime, and its honesty about scope is part of why it became foundational. Because the parameters barely move, the features are effectively frozen at their random initialization: there is no representation learning. Real networks of practical width, especially with small initialization or large learning rates, routinely leave this regime and do learn features, and they often generalize better than the corresponding kernel. So the NTK is best read as a precise, tractable boundary case, the tangent line to deep learning, rather than a full account of it. Its value is that it turned vague intuitions about wide networks into theorems, and it set the reference against which feature-learning phenomena are now measured.",
        ],
      },
    ],
  },
  {
    slug: "cap-sets-polynomial-method",
    title: "Three pages that shrank the cap set problem",
    area: "Combinatorics",
    date: "2026-07-14",
    paper: {
      title: "On large subsets of F_q^n with no three-term arithmetic progression",
      authors: "Jordan Ellenberg, Dion Gijswijt (after Croot–Lev–Pach)",
      year: "2016",
      venue: "Annals of Mathematics",
    },
    blurb:
      "A cap set in F_3^n has no three points in arithmetic progression. For decades the best bounds were barely below the trivial 3^n. The polynomial method dropped the base to about 2.756 in a few pages. A review.",
    body: [
      {
        p: [
          "A cap set is a subset A of the vector space F_3^n containing no three distinct points x, y, z with x + z = 2y, equivalently no nontrivial three-term arithmetic progression; over F_3 this is the same as no three collinear points, the abstract version of the card game SET. The problem is to bound the largest possible size of A as n grows.",
          "The trivial bound is 3^n. Through Fourier-analytic arguments the known upper bounds had crept down only to 3^n divided by a polynomial in n, and whether the true growth rate had base strictly less than 3 was a well-known open question.",
        ],
      },
      {
        h: "The breakthrough",
        p: [
          "In 2016 Croot, Lev, and Pach introduced a strikingly short polynomial argument for a closely related problem in (Z/4)^n. Within weeks Ellenberg and Gijswijt adapted it to F_3^n and proved that any cap set has size at most C times c^n with c approximately 2.755, a base strictly below 3. The whole argument fits in a few pages and uses no Fourier analysis at all.",
          "The idea: suppose A is a cap set. The cap condition (no distinct x, y, z with x + y + z = 0) forces a polynomial detecting that relation to vanish off the diagonal, which pins down the rank of an associated matrix indexed by A. That rank is bounded two ways. Below, it is at least |A|. Above, it is at most the number of monomials of bounded total degree: over F_3 each variable's exponent is at most 2 (since t^3 = t), so there are 3^n monomials in all, but restricting to total degree at most 2n/3 leaves only about c^n of them, with c strictly below 3. That total-degree truncation, not the per-variable cap, is what drops the base under 3. Comparing the two bounds caps |A| by C times c^n.",
        ],
      },
      {
        h: "Why it resonated",
        p: [
          "The method was almost immediately abstracted into the 'slice rank' of a tensor, and used to settle other long-standing problems, including a resolution of the Erdős–Szemerédi sunflower conjecture in the relevant regime and progress on tri-colored sum-free sets. It is now a standard tool, the polynomial method's most quotable success after Dvir's solution of the finite-field Kakeya problem.",
          "For a student the lesson is bracing: a problem attacked for decades with heavy analytic machinery yielded to an elementary dimension count, once the right polynomial was written down. The bound is not known to be tight, and closing the gap between the c ~ 2.756 upper bound and the best lower bounds remains open, which is part of why the area is still lively.",
        ],
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
