---
layout: default
title: "The Software Engineer's Cliche Notepad"
section_navigation: true
---

# The Software Engineer's Cliche Notepad

*One-line reminders for software engineers. Some old, some new. And a few disagree with each other.* 

Cliches are lessons that survived. They travel because they're short, and they mislead for the same reason: they hide when they stop being true. Where two of these pull against each other, you've found a real trade-off. Knowing which one applies today is the job.

**Use it** to challenge a change, open a review, run a critique - solo or with AI assistants or agents.
**Improve it** by adding a mantra, or by challenging one and saying when it's wrong. <a class="button" href="https://github.com/vikasrajput/cliche-pad/edit/main/engg-cliche.md">PRs welcome</a>

## Contents

**[1. Understand - Know what you are changing](#1-understand---know-what-you-are-changing)** <br>
|  [Read the Ticket](#read-the-ticket)  |  [Explore the Codebase](#explore-the-codebase)  |  [Learn the Business](#learn-the-business)  |  [Nail the Requirement](#nail-the-requirement)  |  [Bound the Work](#bound-the-work)  |  [Trace Dependencies](#trace-dependencies)  |  [Spot the Risks](#spot-the-risks)  |  [Talk to People](#talk-to-people)  |  [Set Up Locally](#set-up-locally)  |  [Get Ready to Start](#get-ready-to-start)  |

**[2. Design - Make the change easy to reason about](#2-design---make-the-change-easy-to-reason-about)** <br>
|  [Keep It Small](#keep-it-small)  |  [Name Things](#name-things)  |  [Use the Type System](#use-the-type-system)  |  [Shape the Interface](#shape-the-interface)  |  [Handle Errors](#handle-errors)  |  [Model State](#model-state)  |  [Plan the Data](#plan-the-data)  |  [Think Concurrently](#think-concurrently)  |  [Build Trust Boundaries](#build-trust-boundaries)  |  [Sketch Before Coding](#sketch-before-coding)  |

**[3. Implement - Write code people can trust](#3-implement---write-code-people-can-trust)** <br>
|  [Small Functions](#small-functions)  |  [Readable Code](#readable-code)  |  [Control Flow](#control-flow)  |  [Collections](#collections)  |  [Nulls and Defaults](#nulls-and-defaults)  |  [Resource Lifetimes](#resource-lifetimes)  |  [Async Work](#async-work)  |  [External Calls](#external-calls)  |  [Configuration](#configuration)  |  [Reuse Wisely](#reuse-wisely)  |

**[4. Test - Prove the behaviour](#4-test---prove-the-behaviour)** <br>
|  [Unit Tests](#unit-tests)  |  [Boundary Cases](#boundary-cases)  |  [Properties](#properties)  |  [Integration Tests](#integration-tests)  |  [Contract Tests](#contract-tests)  |  [Test Doubles](#test-doubles)  |  [Test Data](#test-data)  |  [Deterministic Tests](#deterministic-tests)  |  [Performance Tests](#performance-tests)  |  [Security Tests](#security-tests)  |

**[5. Debug - Find the cause](#5-debug---find-the-cause)** <br>
|  [Reproduce It](#reproduce-it)  |  [Gather Evidence](#gather-evidence)  |  [Form a Hypothesis](#form-a-hypothesis)  |  [Use the Tools](#use-the-tools)  |  [Runtime Surprises](#runtime-surprises)  |  [Races](#races)  |  [Network Failures](#network-failures)  |  [Slow Code](#slow-code)  |  [Data Bugs](#data-bugs)  |  [Finish the Fix](#finish-the-fix)  |

**[6. Review - Make the change stronger](#6-review---make-the-change-stronger)** <br>
|  [Read the Diff](#read-the-diff)  |  [Correctness](#correctness)  |  [Design Fit](#design-fit)  |  [Readability](#readability)  |  [Test Quality](#test-quality)  |  [Security Review](#security-review)  |  [Compatibility](#compatibility)  |  [Review Conversations](#review-conversations)  |  [Receive Feedback](#receive-feedback)  |  [Approve Responsibly](#approve-responsibly)  |

**[7. Integrate - Make it work with everything else](#7-integrate---make-it-work-with-everything-else)** <br>
|  [Git Basics](#git-basics)  |  [Useful Commits](#useful-commits)  |  [Branches](#branches)  |  [Merge Conflicts](#merge-conflicts)  |  [Dependencies](#dependencies)  |  [Build Systems](#build-systems)  |  [Continuous Integration](#continuous-integration)  |  [Environment Parity](#environment-parity)  |  [Schema Changes](#schema-changes)  |  [Artifact Integrity](#artifact-integrity)  |

**[8. Release - Put the change into real use](#8-release---put-the-change-into-real-use)** <br>
|  [Release Readiness](#release-readiness)  |  [Deployment Targets](#deployment-targets)  |  [Safe Rollouts](#safe-rollouts)  |  [Rollback](#rollback)  |  [Migration Execution](#migration-execution)  |  [Feature Flags](#feature-flags)  |  [Release Signals](#release-signals)  |  [Tell People](#tell-people)  |  [Verify in Production](#verify-in-production)  |  [Handover](#handover)  |

**[9. Operate - Keep the software useful](#9-operate---keep-the-software-useful)** <br>
|  [On-call](#on-call)  |  [Alerts](#alerts)  |  [Incident Response](#incident-response)  |  [Logs](#logs)  |  [Metrics](#metrics)  |  [Reliability](#reliability)  |  [Capacity](#capacity)  |  [Security Maintenance](#security-maintenance)  |  [Support Work](#support-work)  |  [Reduce Toil](#reduce-toil)  |

**[10. Evolve - Leave the code better](#10-evolve---leave-the-code-better)** <br>
|  [Refactor Safely](#refactor-safely)  |  [Technical Debt](#technical-debt)  |  [Upgrades](#upgrades)  |  [API Evolution](#api-evolution)  |  [Data Evolution](#data-evolution)  |  [Delete Code](#delete-code)  |  [Keep Knowledge Useful](#keep-knowledge-useful)  |  [Learn Deliberately](#learn-deliberately)  |  [Choose Better Tools](#choose-better-tools)  |  [Engineering Stewardship](#engineering-stewardship)  |

## 1. Understand - Know what you are changing

### Read the Ticket

- A ticket is an invitation to understand.
- Ask what the user cannot do today.
- The title is not the whole requirement.
- Read the acceptance criteria before the implementation notes.
- Clarify the verb behind the feature.
- A screenshot shows symptoms, not necessarily causes.
- Ask what should happen instead.
- Distinguish the request from the proposed fix.
- Missing detail is not permission to invent behaviour.
- Confirm whether this is a bug or a change.

### Explore the Codebase

- Read before you write.
- Follow one request end to end.
- Find the entry point.
- Search before adding a helper.
- Existing conventions are part of the specification.
- The call site explains the abstraction.
- Read the tests to learn the promises.
- Follow the imports, not your assumptions.
- Generated code needs its generator.
- Find where the state actually lives.

### Learn the Business

- Learn the domain before naming the class.
- Business rules hide in ordinary conditionals.
- Ask why the exception exists.
- A customer is not always an account.
- Money needs a currency.
- Dates need a business meaning.
- Identifiers are not interchangeable.
- Preserve distinctions the business cares about.
- The same word can mean different things across teams.
- Find the rule's owner.

### Nail the Requirement

- Define expected behaviour with examples.
- "Fast" needs a threshold.
- "Empty" needs a definition.
- "Optional" needs a default.
- Ask what happens on the second attempt.
- Specify what must not change.
- Acceptance criteria should survive a failing test.
- Include the unhappy path.
- Distinguish missing from zero.
- A requirement without an observable outcome is unfinished.

### Bound the Work

- Fix the problem, not the neighbourhood.
- Scope creep starts with "while I'm here."
- Separate cleanup from behaviour changes.
- Name the non-goals.
- A small ticket can cross many boundaries.
- Budget time for understanding.
- Keep unrelated improvements in another change.
- Find the smallest complete slice.
- Small is not the same as incomplete.
- Know where to stop.

### Trace Dependencies

- Your code has callers you have not met.
- Check both sides of the interface.
- Follow the dependency to its owner.
- Shared helpers have shared consequences.
- A dependency can fail independently.
- Look for indirect consumers.
- Check the package version actually installed.
- Read the supported runtime matrix.
- A local change can become a remote outage.
- Inspect the lockfile before blaming the manifest.

### Spot the Risks

- Unknowns belong on the plan.
- Identify what is hard to undo.
- A data change deserves extra caution.
- Find the behaviour without coverage.
- Security-sensitive paths need explicit review.
- Beware the code nobody wants to touch.
- Ask which failure would hurt most.
- Risk follows impact, not line count.
- A one-line change can break a thousand callers.
- Separate uncertainty from implementation effort.

### Talk to People

- Ask early, not after building the wrong thing.
- Bring evidence to the question.
- Show what you already investigated.
- Write the question someone can answer.
- The maintainer knows the scar tissue.
- Pair when shared context beats another message.
- Clarification is work, not interruption.
- State assumptions without disguising them as facts.
- Confirm decisions where the team can find them.
- Don't make colleagues reverse-engineer your confusion.

### Set Up Locally

- Reproduce the baseline before changing it.
- Use the project's supported toolchain.
- Read the setup instructions completely.
- Local secrets stay local.
- Know which environment your command targets.
- A running process is not necessarily a healthy service.
- Check the port before blaming the application.
- Fixtures should not require production access.
- Setup scripts are code too.
- Capture the failing command exactly.

### Get Ready to Start

- Have a way to know when it works.
- A plan should name the risky step.
- Start with the uncertainty that could invalidate everything.
- Know how to back out.
- Confirm the branch before editing.
- Preserve work you did not create.
- Understand the dirty working tree.
- Keep the feedback loop short.
- Make your first change explainable.
- Readiness beats premature typing.

## 2. Design - Make the change easy to reason about

### Keep It Small

- Solve today's problem without building tomorrow's framework.
- You aren't going to need it.
- Simple does not mean simplistic.
- Fewer moving parts mean fewer moving failures.
- Prefer a clear branch over a clever abstraction.
- Don't generalise from one example.
- Abstraction should remove reasoning, not relocate it.
- A little duplication beats the wrong abstraction.
- Every layer needs a job.
- The best code may be no code.

### Name Things

- Names carry the explanation.
- Name the intent, not the syntax.
- Avoid names that require a comment.
- A boolean should answer a question.
- Units belong in names when types cannot express them.
- Don't call everything a manager.
- A helper's name should reveal its effect.
- Consistent vocabulary beats fashionable vocabulary.
- Rename before misunderstanding becomes convention.
- Short names are not automatically clear names.

### Use the Type System

- Make invalid states unrepresentable.
- Let the compiler carry the invariant.
- A cast is a claim, not proof.
- Model alternatives as alternatives.
- Avoid boolean soup.
- Different identifiers deserve different types.
- Exhaustiveness catches tomorrow's missing case.
- Types cannot validate untrusted runtime data alone.
- An optional field is not a nullable field.
- Prefer narrow types at the boundary.

### Shape the Interface

- Design for the caller.
- Make misuse difficult.
- Hide mechanism behind a meaningful contract.
- Return what the caller needs.
- Avoid parameters that secretly change the operation.
- Defaults are part of the interface.
- An interface should expose obligations.
- Keep public surfaces smaller than private machinery.
- Predictable APIs beat surprising convenience.
- A useful contract names its failure modes.

### Handle Errors

- Errors are part of normal control flow.
- Fail loudly enough to be diagnosed.
- Don't turn failure into success-shaped data.
- Catch what you can meaningfully handle.
- Preserve the original cause.
- Retry only when retry can help.
- Distinguish invalid input from unavailable dependencies.
- Error messages should guide the next action.
- Exceptions should not disappear into empty catches.
- A fallback needs an honest result.

### Model State

- State changes need clear owners.
- Prefer explicit transitions.
- Hidden state creates hidden coupling.
- An enum is not a state machine.
- Define which transitions are forbidden.
- Initialization is a transition too.
- Make partial completion visible.
- Separate persisted state from derived state.
- A state machine needs terminal states.
- State lifetime should match responsibility lifetime.

### Plan the Data

- Schema is a contract.
- Store the meaning, not just the bytes.
- Normalise where consistency matters.
- Denormalise with a maintenance plan.
- Choose keys that survive ordinary change.
- Deletion has business semantics.
- Retention is not an implementation detail.
- Uniqueness needs enforcement.
- Historical facts should not silently become current facts.
- Decide who resolves conflicting updates.

### Think Concurrently

- Concurrency is not parallelism.
- Shared mutable state deserves suspicion.
- A lock needs a protected invariant.
- Ordering must be intentional.
- Cancellation is part of the contract.
- Bound the work in flight.
- Threads do not fix a blocked dependency.
- Atomic operations do not make whole workflows atomic.
- A race can exist without multiple threads.
- Design the ownership before choosing the synchronisation primitive.

### Build Trust Boundaries

- Validate at the boundary.
- Authenticate identity; authorise actions.
- Treat external input as data.
- Least privilege beats convenient privilege.
- Secrets do not belong in source code.
- Encode output for its destination.
- Parameterise queries instead of assembling them.
- Trust must not leak through internal-looking URLs.
- Tenant boundaries belong in every relevant lookup.
- Security decisions should fail closed.

### Sketch Before Coding

- Draw the flow you cannot hold in your head.
- A sequence diagram exposes waiting.
- Write the invariant before the loop.
- List the cases before the conditions.
- Show the owner of each state change.
- Sketch the rollback alongside the forward path.
- Separate the happy path from recovery.
- Pseudocode should clarify, not become another implementation.
- Explain the design without naming the framework.
- Stop sketching when the next uncertainty needs code.

## 3. Implement - Write code people can trust

### Small Functions

- Do one thing and do it well.
- A function should fit its name.
- Separate calculation from side effects.
- Keep the happy path visible.
- Parameters should earn their place.
- Don't smuggle dependencies through global state.
- Return early when it simplifies the story.
- A long function often hides multiple responsibilities.
- Extraction should create meaning, not just smaller files.
- Keep related operations together.

### Readable Code

- Code is read more often than written.
- Clarity beats cleverness.
- Write for the next maintainer.
- Formatting should disappear into convention.
- Avoid making readers simulate the machine.
- Comments explain why, not obvious mechanics.
- A comment cannot redeem misleading code.
- Prefer explicit steps when they reveal intent.
- Keep the abstraction level steady.
- Make surprising behaviour impossible to miss.

### Control Flow

- Flatten unnecessary nesting.
- Every branch should represent a real distinction.
- Guard clauses should not hide failures.
- Watch the fall-through.
- A default case can conceal missing logic.
- Break conditions need progress guarantees.
- Boolean precedence should not be a puzzle.
- Side effects do not belong in obscure predicates.
- A return value should match the path taken.
- Dead code is still reading work.

### Collections

- Choose the collection for the operations.
- Order matters only when the contract says so.
- A set is not a sorted list.
- Duplicate handling needs a rule.
- Empty collections should be ordinary inputs.
- Beware modifying what you are iterating.
- Lazy evaluation changes when failures happen.
- Materialise only when you need ownership or reuse.
- Avoid quadratic work hiding inside tidy loops.
- Hash keys need stable equality.

### Nulls and Defaults

- Missing, empty, and invalid are different states.
- A default can hide a bug.
- Don't replace unknown with zero.
- Optional chaining is not error handling.
- Validate presence before using meaning.
- Null checks should follow ownership boundaries.
- Avoid sentinel values when types can express absence.
- Defaults need domain justification.
- Coalescing should not erase legitimate false values.
- Uninitialised is not the same as deliberately absent.

### Resource Lifetimes

- Open what you can close.
- Cleanup belongs on every exit path.
- Scope resources to their actual use.
- Dispose deterministically when the platform supports it.
- Ownership includes release.
- A timeout does not necessarily stop the work.
- Streams need backpressure.
- Close the transaction before calling the network.
- Don't hold scarce resources while waiting unnecessarily.
- Leaks often begin on exceptional paths.

### Async Work

- Await the work you depend on.
- Fire-and-forget needs supervision.
- Don't block the event loop.
- Propagate cancellation to the work.
- Parallelise independent operations.
- Async does not mean faster.
- Task failures need an observer.
- Context can disappear across asynchronous boundaries.
- Keep synchronous work out of misleading async wrappers.
- Know when the task actually starts.

### External Calls

- Every remote call needs a time budget.
- Network calls can fail after succeeding remotely.
- Idempotency protects retries.
- Don't retry every error.
- Backoff needs jitter.
- Respect the caller's remaining deadline.
- Parse responses before trusting their shape.
- A successful status can carry invalid data.
- Limit response sizes.
- Avoid remote calls inside unbounded loops.

### Configuration

- Configuration is behaviour.
- Validate settings at startup.
- Fail clearly on required missing configuration.
- Keep environment differences explicit.
- Don't scatter configuration reads through business logic.
- Secrets need separate handling.
- A configuration change can be a release.
- Parse once, use typed values.
- Defaults should be visible to operators.
- Names should reveal scope and units.

### Reuse Wisely

- Search for existing behaviour before recreating it.
- Reuse the invariant, not merely similar syntax.
- Shared code needs stable common meaning.
- Don't force unrelated callers through one abstraction.
- A utility folder is not a design.
- Dependencies should pull their weight.
- Copying code copies its assumptions.
- Prefer standard libraries when they meet the need.
- Don't build a framework around a private helper.
- Reuse should reduce total maintenance.

## 4. Test - Prove the behaviour

### Unit Tests

- Test behaviour, not implementation trivia.
- One test should tell one clear story.
- Arrange so the failure is obvious.
- Assert the outcome that matters.
- A test name should explain the promise.
- Keep unit tests independent.
- Tests should not need execution order.
- Use the smallest fixture that proves the case.
- Avoid assertions that merely repeat the implementation.
- Production refactors should not break behaviour-focused tests.

### Boundary Cases

- Test zero, one, and many.
- Test the first and last element.
- Check just below and just above the limit.
- Empty input deserves a test.
- Include unexpected whitespace.
- Test missing fields separately from blank fields.
- Watch integer boundaries.
- Unicode is not an exotic exception.
- Test a leap day when dates matter.
- A boundary condition is not a rare condition.

### Properties

- Test the invariant across many inputs.
- Round trips should preserve the promised meaning.
- Sorting should not lose elements.
- Idempotent operations deserve repeated execution tests.
- Generated inputs need meaningful constraints.
- Shrink the failure to understand it.
- Random testing needs reproducible seeds.
- Metamorphic tests help when exact answers are difficult.
- A property should survive implementation changes.
- Don't confuse many examples with a universal guarantee.

### Integration Tests

- Test the seam with the real dependency.
- Wiring bugs deserve real wiring tests.
- Include serialization in the journey.
- Verify transaction behaviour across actual calls.
- Test connection failures explicitly.
- Integration fixtures need isolation.
- A fake database cannot prove database-specific behaviour.
- Exercise the authentication boundary.
- Verify persistence after reopening.
- Cleanup should run even when assertions fail.

### Contract Tests

- Test what consumers rely on.
- Contracts include errors.
- Consumers may depend on undocumented behaviour.
- Verify old clients against new providers.
- Schema compatibility is not behavioural compatibility.
- Pact with the caller, not just the parser.
- Optional fields can still affect consumers.
- Test pagination continuation.
- Check rate-limit responses.
- Contract changes need coordinated expectations.

### Test Doubles

- Mock boundaries, not every function.
- A mock can agree with a broken assumption.
- Fakes need fidelity where behaviour matters.
- Stubs should not become secret specifications.
- Don't mock the code under test.
- Verify interactions only when interactions are the contract.
- Excessive mocking signals excessive coupling.
- Keep test doubles simpler than production.
- A fake clock beats sleeping.
- Name the limitation of the double.

### Test Data

- Fixtures should communicate the relevant difference.
- Test data must not contain real secrets.
- Realistic does not mean personally identifiable.
- Factories need safe defaults.
- Shared fixtures can spread accidental assumptions.
- Unique test identities prevent cross-test collisions.
- Include malformed data deliberately.
- Test currencies with different minor units.
- Data builders should not hide the important values.
- Clean fixtures are not proof of dirty-data handling.

### Deterministic Tests

- Flaky tests train people to ignore failures.
- Control time.
- Control randomness.
- Control external state.
- Don't sleep and hope.
- Wait for a condition with a deadline.
- Parallel tests need separate resources.
- Restore global state after changing it.
- A rerun is not a fix.
- Reproducible failures shorten debugging.

### Performance Tests

- Measure before optimising.
- Benchmark representative work.
- Warm-up affects results.
- Test cold starts separately.
- Report distributions, not just averages.
- Throughput is not latency.
- Load tests need realistic arrival patterns.
- Include large inputs.
- Measure memory alongside execution time.
- A faster benchmark can hide a slower user journey.

### Security Tests

- Test denied access as well as granted access.
- Try another tenant's identifier.
- Verify secrets stay out of logs.
- Test malicious input as untrusted content.
- Check size limits before parsing.
- Verify output encoding.
- Test expired credentials.
- Authorisation needs object-level cases.
- A happy-path login test proves little security.
- Regression-test the exploit you fixed.

## 5. Debug - Find the cause

### Reproduce It

- Reproduce before theorising.
- Capture exact steps.
- Match the failing version.
- Preserve the original input safely.
- Reduce the case without removing the failure.
- "Sometimes" needs observations.
- Check whether the failure is environment-specific.
- Keep the failing test red until the fix.
- Record the expected and actual result.
- A minimal reproduction is a powerful explanation.

### Gather Evidence

- Read the first relevant error.
- Correlation is not causation.
- Preserve evidence before restarting.
- Timestamps need timezones.
- Compare a successful request with a failing one.
- Logs can be incomplete.
- An absent log does not prove absent execution.
- Check what changed.
- Record facts separately from interpretations.
- Don't let a plausible story outrun the evidence.

### Form a Hypothesis

- Change one variable at a time.
- Ask what would disprove your theory.
- Start with the simplest explanation consistent with evidence.
- Check the premise.
- A hypothesis needs a test.
- Rule out the environment before rewriting the algorithm.
- Don't debug by superstition.
- Expected behaviour can be the mistaken assumption.
- Keep competing explanations alive.
- Guess, test, learn; don't guess, patch, pray.

### Use the Tools

- Inspect the stack, not just the message.
- Breakpoints should answer questions.
- Watch values at the boundary.
- Step over noise; step into uncertainty.
- A debugger changes timing.
- Trace the process that actually serves the request.
- Profilers beat intuition for hotspots.
- Compare structured output instead of eyeballing dumps.
- Learn the tool before the incident.
- Capture the command that revealed the clue.

### Runtime Surprises

- Check the runtime version.
- Locale can change behaviour.
- Environment variables are inputs.
- Encoding mismatches can masquerade as data corruption.
- Timezones turn simple dates complicated.
- Floating-point equality deserves caution.
- Integer overflow may not announce itself.
- Garbage collection can explain pauses.
- File permissions differ across environments.
- Case sensitivity can break portable assumptions.

### Races

- Timing bugs hate observation.
- A successful rerun does not disprove a race.
- Log ownership transitions.
- Look for check-then-act gaps.
- Shared caches can leak test state.
- Reproduce with controlled scheduling where possible.
- Deadlocks need a wait graph.
- A timeout can hide a lock-order problem.
- Atomics do not repair incorrect protocols.
- Inspect cancellation during partial completion.

### Network Failures

- Check DNS before blaming the application.
- A reachable host is not a working endpoint.
- TLS failures need certificate context.
- Proxy settings can change the route.
- Connection pools have limits.
- Retries can amplify an outage.
- Check whether the remote side received the request.
- Distinguish connect time from response time.
- A timeout is evidence of waiting, not necessarily failure.
- Inspect redirects before assuming the destination.

### Slow Code

- Find the bottleneck before changing the code.
- Count calls as well as their duration.
- Beware the query inside the loop.
- Allocations can be the hidden cost.
- Check contention before adding workers.
- Measure under representative load.
- A slow dependency can fill your queues.
- Trace the critical path.
- CPU usage alone cannot explain latency.
- Optimise the expensive operation, not the impressive-looking one.

### Data Bugs

- Compare stored values with displayed values.
- Check the transformation chain.
- A join can multiply rows.
- Nulls can change aggregate meaning.
- Rounding order matters.
- Stale data can look like incorrect logic.
- Validate the source before fixing the presentation.
- Check filters before blaming missing records.
- Duplicate identifiers can explain inconsistent lookups.
- Reconciliation needs a stable snapshot.

### Finish the Fix

- Fix the cause, not just the symptom.
- Add a regression test.
- Explain why the fix works.
- Verify the original reproduction.
- Remove temporary instrumentation safely.
- Don't widen the fix without evidence.
- Check adjacent cases affected by the same cause.
- A workaround needs an expiry plan.
- Document surprising root causes.
- Stop debugging when the evidence closes the question.

## 6. Review - Make the change stronger

### Read the Diff

- Review the change, not just the new lines.
- Read the surrounding code.
- Inspect deleted behaviour.
- Generated diffs need source-level review.
- Check the file list before the details.
- A rename can hide a behaviour change.
- Compare the diff with the stated intent.
- Whitespace noise steals review attention.
- Look for accidentally included files.
- Review the final diff after revisions.

### Correctness

- Follow every exit path.
- Check the invariant after each mutation.
- Off-by-one errors deserve deliberate inspection.
- Verify boundary conditions.
- Watch swapped arguments with identical types.
- Check units before arithmetic.
- Success must mean what the caller expects.
- A missing branch can be a missing requirement.
- Check cancellation outcomes.
- Look for partial writes.

### Design Fit

- New abstractions need real callers.
- Check whether responsibilities moved or merely multiplied.
- Dependencies should point in a deliberate direction.
- Ask what becomes harder to change.
- A helper should not expose private machinery.
- Don't approve speculative extension points.
- Keep business rules out of accidental infrastructure layers.
- Check consistency with nearby patterns.
- Duplication can reveal a missing concept.
- Review the ownership model.

### Readability

- Confusion is useful review feedback.
- Ask for names before asking for comments.
- Cleverness needs a maintenance justification.
- Prefer examples over vague style arguments.
- Code should explain the common path.
- Formatting disputes belong to automation when possible.
- A long expression can hide multiple decisions.
- Comments should match the current code.
- Remove misleading terminology.
- Review for the reader who missed the meeting.

### Test Quality

- A green suite can miss the changed behaviour.
- Check that the regression test fails without the fix.
- Tests need meaningful assertions.
- Review the fixture as carefully as the code.
- Watch tests that only check mock agreement.
- Missing negative cases matter.
- Check test independence.
- A skipped test needs a reason.
- Avoid approving flaky coverage.
- Test names should survive implementation changes.

### Security Review

- Follow input to its dangerous use.
- Check authorisation after resource lookup.
- Validate redirects.
- Review secret handling.
- Check whether logs expose sensitive fields.
- User-controlled paths need containment.
- A new dependency expands the trust surface.
- Review privilege changes explicitly.
- Don't confuse authentication with permission.
- Verify isolation across tenants.

### Compatibility

- Public behaviour includes failure behaviour.
- Check old callers, not just new tests.
- A stricter parser can break valid historical inputs.
- Defaults can be breaking changes.
- Serialised formats outlive the current process.
- Persisted enums need upgrade semantics.
- Removing a parameter needs caller discovery.
- Check rollback compatibility.
- A database migration can break the previous release.
- Consumers may deploy later than you.

### Review Conversations

- Ask before accusing.
- Explain the consequence behind the suggestion.
- Separate blockers from preferences.
- Be specific enough to act on.
- Praise useful reasoning, not just agreeable code.
- The author is not the defect.
- Suggest alternatives when rejecting an approach.
- Don't make a review a surprise redesign.
- Resolve misunderstandings in conversation when text stalls.
- Keep the decision visible after the call.

### Receive Feedback

- Feedback is about the change, not your worth.
- Explain context without becoming defensive.
- A reviewer can expose missing documentation.
- Ask which risk the comment addresses.
- Don't accept a suggestion you cannot explain.
- Recheck the whole change after local edits.
- Resolve comments with evidence.
- Keep the review moving.
- Disagreement needs a decision, not endless replies.
- Thank the person who caught the expensive mistake.

### Approve Responsibly

- Approval means you examined the relevant risks.
- Don't rubber-stamp familiar authors.
- Know the limits of your review.
- Escalate specialist questions when needed.
- Review urgency is not permission to ignore correctness.
- Small changes still deserve attention.
- Confirm required checks finished.
- A stale approval may need renewal.
- Own what you approve.
- Merge readiness includes unresolved discussions.

## 7. Integrate - Make it work with everything else

### Git Basics

- Know what is staged.
- Inspect before committing.
- Untracked files can contain the missing change.
- Ignore generated noise deliberately.
- Don't commit credentials.
- Preserve someone else's working changes.
- A clean tree is not proof of correct code.
- Check the remote before pushing.
- History is a team resource.
- Destructive commands need explicit intent.

### Useful Commits

- One commit should tell one coherent story.
- Explain why the change exists.
- Keep the message aligned with the diff.
- Separate mechanical edits from semantic edits when practical.
- Commit complete behaviour, not unexplained fragments.
- A revert should have understandable scope.
- Avoid hiding unrelated fixes.
- Include the relevant issue reference.
- Don't make reviewers reconstruct your sequence of experiments.
- Useful history helps tomorrow's diagnosis.

### Branches

- Long-lived branches collect integration debt.
- Rebase with awareness of shared history.
- Branch names should identify the work.
- Keep the base branch current.
- Don't mistake branch isolation for runtime isolation.
- Feature branches need a destination.
- A branch is not a backup strategy.
- Check which changes the branch actually contains.
- Short branches shorten uncertainty.
- Coordinate before rewriting published commits.

### Merge Conflicts

- A textual merge is not a semantic merge.
- Understand both sides before choosing.
- Conflict markers are unfinished work.
- Don't resolve by deleting unfamiliar behaviour.
- Recheck imports after conflict resolution.
- Re-run affected tests after merging.
- Two correct changes can combine incorrectly.
- Ask the other author about changed intent.
- Inspect the merged result, not just conflict hunks.
- Lockfile conflicts need package-manager reasoning.

### Dependencies

- Version ranges are policy.
- Transitive dependencies still enter your application.
- Read upgrade notes.
- Pin with intent, update with discipline.
- A vulnerability report needs exposure analysis.
- Licences travel with packages.
- Package names can be deceptive.
- Check maintainer activity before deep adoption.
- Don't update dependencies blindly to silence a warning.
- The smallest dependency can have installation privileges.

### Build Systems

- A build should declare its inputs.
- Hidden inputs destroy reproducibility.
- Cache keys are correctness boundaries.
- Clean builds expose stale assumptions.
- Build order should follow dependencies.
- Generated outputs need reproducible sources.
- Tool versions belong in the build contract.
- Build failures should point to actionable causes.
- Incremental success does not prove clean-build success.
- Don't make every build contact production.

### Continuous Integration

- CI is the shared feedback loop.
- Required checks should test real obligations.
- A flaky gate invites bypasses.
- Fail fast on cheap, decisive checks.
- Parallel jobs need isolated state.
- Build logs should not leak secrets.
- CI credentials need least privilege.
- Untrusted pull requests need constrained execution.
- The pipeline itself needs review.
- Green means the checks passed, not everything works.

### Environment Parity

- Configuration differences need visibility.
- Match critical runtime assumptions.
- Localhost can conceal network boundaries.
- Development credentials should not work in production.
- Test environments need representative constraints.
- A larger machine can hide inefficient code.
- Feature availability can differ by environment.
- Parity is about relevant behaviour, not identical cost.
- Timezones deserve consistent treatment.
- Environment drift needs detection.

### Schema Changes

- Expand before you contract.
- Migrations need restart semantics.
- Backfills compete with live traffic.
- Check locking behaviour before large schema operations.
- New constraints need existing-data validation.
- Deploy readers before incompatible writers.
- Column removal needs consumer evidence.
- Migration scripts deserve tests.
- Data rollback is harder than code rollback.
- Keep old binaries compatible during rollout.

### Artifact Integrity

- Build once, promote the same artifact.
- Know what you are shipping.
- Sign artifacts when your threat model requires it.
- Checksums need a trusted reference.
- Provenance should follow the package.
- Keep release artifacts immutable.
- A tag should resolve to a known revision.
- Installation scripts are executable trust.
- Verify the artifact after transfer.
- Release permissions are powerful permissions.

## 8. Release - Put the change into real use

### Release Readiness

- Shipping needs an owner.
- Check the actual release candidate.
- Readiness includes recovery.
- Don't release an unexplained failing check.
- Known issues need explicit acceptance.
- Support teams need the relevant context.
- Confirm feature prerequisites.
- A release checklist should catch expensive omissions.
- Readiness is evidence, not confidence.
- Know what success looks like after deployment.

### Deployment Targets

- Check the account before the command.
- Check the region before the rollout.
- Names are not enough to identify environments.
- Production requires deliberate targeting.
- Verify the deployment's effective configuration.
- Permissions can differ from local expectations.
- Capacity needs to exist before the release.
- Infrastructure state can drift from code.
- A deployment plan should reveal destructive operations.
- Know which service the command actually changes.

### Safe Rollouts

- Start with a small blast radius.
- Canary users still deserve working software.
- Rollout stages need promotion criteria.
- Pause on evidence, not embarrassment.
- Compare the canary with a meaningful baseline.
- A percentage is not an impact estimate.
- Watch the full user journey.
- Gradual rollout cannot fix shared-database incompatibility.
- Separate exposure from deployment when useful.
- A successful first minute is not sufficient evidence.

### Rollback

- Rollback needs rehearsal.
- Keep the previous artifact available.
- Know which changes cannot be reversed.
- A rollback can replay old bugs.
- Feature rollback and binary rollback are different.
- Define the rollback trigger beforehand.
- Restore compatibility before restoring traffic.
- Rolling back code does not undo side effects.
- Confirm the rollback actually reached every instance.
- Recovery should not depend on the absent author.

### Migration Execution

- Check the checkpoint before restarting.
- Count before and after.
- Preserve provenance through transformation.
- Verify the final delta.
- Dual writes need reconciliation.
- Cutover needs a single coordinator.
- Freeze windows need real enforcement.
- Migration progress should be observable.
- Sampling cannot prove complete migration correctness.
- Keep recovery inputs until reconciliation completes.

### Feature Flags

- Flags need owners.
- Flags need expiry dates.
- Every flag adds possible states.
- Test important combinations.
- A kill switch needs permission and reachability.
- Flag defaults matter during outages.
- Don't expose private features through client-only checks.
- Remove dead branches after adoption.
- Flag changes need auditability.
- A disabled feature can still consume resources.

### Release Signals

- Instrument before exposing the change.
- Compare errors by release version.
- Deployment markers help explain graphs.
- New code needs observable outcomes.
- Watch latency alongside failure rate.
- Missing traffic can make errors look improved.
- A dashboard needs actionable thresholds.
- Track adoption separately from deployment completion.
- Check the downstream impact.
- Signals should distinguish old instances from new ones.

### Tell People

- Release notes should explain user impact.
- Don't announce success before verification.
- Explain changed behaviour plainly.
- Breaking changes need migration instructions.
- Support needs symptoms and workarounds.
- Communicate delays before others discover them.
- A rollback deserves a clear update.
- Keep internal details out of customer-facing messages.
- Status messages should separate fact from investigation.
- Say who should act.

### Verify in Production

- Verify the deployed version.
- Smoke tests should exercise meaningful behaviour.
- A healthy process can serve broken requests.
- Check persistence, not just the response.
- Verify permissions with appropriate test identities.
- Test safely without polluting customer data.
- Observe background jobs after release.
- Check scheduled work at its actual execution time.
- Confirm the change reached the intended population.
- Deployment success is not feature success.

### Handover

- Hand over responsibility, not just links.
- Runbooks need the current release context.
- Support acceptance should be explicit.
- On-call needs the new failure modes.
- Document the emergency stop.
- Keep escalation contacts current.
- Explain the expected noise after rollout.
- Ownership survives the launch celebration.
- Close temporary release access.
- Release completion includes operational readiness.

## 9. Operate - Keep the software useful

### On-call

- The pager is a responsibility, not a trophy.
- Know your escalation path.
- Read the handover before the shift.
- Fatigue is a reliability risk.
- On-call needs recovery time.
- Pages should reach the service owner.
- Don't let one expert become permanent infrastructure.
- Escalate when impact exceeds your authority.
- The rota needs coverage for real absences.
- A calm response starts before the page.

### Alerts

- Page on actionable impact.
- Alerts need owners.
- Thresholds need workload context.
- Noise hides the important signal.
- Deduplicate correlated symptoms.
- Maintenance suppression needs an end time.
- Alert rules need testing.
- A notification is not automatically an incident.
- Include the next diagnostic step.
- Review alerts that nobody acts on.

### Incident Response

- Stabilise first, investigate second.
- One incident needs one coordinator.
- Keep a timeline.
- Communicate before silence becomes speculation.
- Protect evidence while restoring service.
- Assign actions explicitly.
- Use the runbook without abandoning judgement.
- Don't make five simultaneous unexplained changes.
- Customer impact outranks internal convenience.
- Declare recovery against observable criteria.

### Logs

- Log events with context.
- Secrets are not diagnostic context.
- Correlation IDs connect the journey.
- Structured logs beat fragile text parsing.
- Log levels should express operational meaning.
- Avoid logging entire sensitive payloads.
- Repeated errors need aggregation.
- Timestamps should be comparable.
- Logging must not become the failure.
- Retention needs a purpose and a limit.

### Metrics

- Measure the user's experience.
- Averages hide tail pain.
- Counters and gauges mean different things.
- High cardinality has a cost.
- Missing metrics need interpretation.
- A rate needs a time window.
- Denominators can change the story.
- Compare compatible populations.
- Monitor saturation before collapse.
- A metric without a decision becomes decoration.

### Reliability

- Timeouts need end-to-end budgeting.
- Retries need limits.
- Circuit breakers need recovery behaviour.
- Bulkheads need genuine isolation.
- Graceful degradation must remain honest.
- Redundancy needs independent failure domains.
- Backups need restore evidence.
- Availability is not durability.
- Error budgets should influence release decisions.
- Reliability promises need operational investment.

### Capacity

- A queue buys time, not capacity.
- Bound the backlog.
- Autoscaling reacts after demand changes.
- Scaling needs startup time.
- Hot partitions defeat average capacity.
- Connection limits can become the bottleneck.
- Scale after understanding the constrained resource.
- Headroom protects against uncertainty.
- Backpressure should reach the producer.
- Capacity plans need peak scenarios.

### Security Maintenance

- Patch what you actually run.
- Asset visibility precedes patch coverage.
- Rotate credentials without breaking legitimate callers.
- Revoke unused access.
- Audit privileged actions.
- Check whether expired identities still hold sessions.
- Security fixes need deployment evidence.
- Incident containment needs authority.
- Review exposed endpoints periodically.
- Vulnerability age matters alongside severity.

### Support Work

- A support ticket can reveal a product defect.
- Ask for safe, relevant diagnostic data.
- Never request secrets for convenience.
- Repeated manual fixes deserve investigation.
- Customer context helps prioritise impact.
- Workarounds should not become undocumented obligations.
- Track the problem behind recurring symptoms.
- Close the loop with the affected person.
- Support knowledge should feed engineering.
- A resolved ticket is not always a resolved problem.

### Reduce Toil

- Automate repetition after understanding it.
- Toil scales with demand.
- Scripts need failure handling.
- Automation needs observable results.
- A manual safety check may deserve automated enforcement.
- Don't automate an unstable process blindly.
- Measure the work eliminated.
- Keep an escape path for failed automation.
- Operational scripts deserve code review.
- Eliminate the cause when automation only treats symptoms.

## 10. Evolve - Leave the code better

### Refactor Safely

- Refactoring preserves observable behaviour.
- Change structure separately from intent.
- Tests protect the move.
- Make the next change easier.
- Rename to reveal meaning.
- Delete duplication only when the meaning is shared.
- Move in small steps.
- Check callers after changing boundaries.
- A refactor needs a reason beyond aesthetic preference.
- Stop when the code supports the actual need.

### Technical Debt

- Debt charges maintenance interest.
- Name the debt precisely.
- Debt needs an owner.
- Prioritise debt by friction and risk.
- A shortcut should record its consequence.
- Not all old code is debt.
- Interest can arrive as slower learning.
- Pay debt where change is frequent.
- Cosmetic cleanup is not automatically debt reduction.
- A debt register needs decisions, not just entries.

### Upgrades

- Read the breaking changes first.
- Upgrade one risky layer at a time.
- Verify runtime support dates.
- Test the application, not just package installation.
- Major versions need compatibility evidence.
- Deprecation warnings are early migration signals.
- Keep upgrade steps reproducible.
- Check transitive changes.
- Rollback needs the previous dependency set.
- An upgrade is complete only when production uses it.

### API Evolution

- Consumers have their own release schedules.
- Version the contract deliberately.
- Deprecation needs notice.
- Monitor old endpoint usage.
- A renamed field needs a transition.
- New enum values can break exhaustive clients.
- Maintain old semantics during the compatibility window.
- Document replacement behaviour.
- Sunset dates need accountable owners.
- Removing compatibility code needs evidence of migrated consumers.

### Data Evolution

- Facts outlive the code that created them.
- Schema history needs interpretation.
- Backfill derived values with provenance.
- Historical nulls need explicit treatment.
- Reprocessing can repeat side effects.
- Data correction needs auditability.
- Preserve identifiers across migrations when possible.
- A new definition may require a new field.
- Don't rewrite history to simplify today's query.
- Retention changes need legal and business review.

### Delete Code

- Unused code still costs understanding.
- Search callers before deleting.
- No recent traffic is not proof of no use.
- Check scheduled execution.
- Delete obsolete tests with obsolete behaviour.
- Remove dead flags completely.
- Uninstall unused dependencies.
- Retire configuration alongside the feature.
- Clean up permissions after removing the capability.
- Deletion should reduce the operational footprint too.

### Keep Knowledge Useful

- Documentation should match current behaviour.
- Fix broken examples.
- Explain the non-obvious decision.
- Delete obsolete instructions.
- Keep setup steps executable.
- Link decisions to the relevant code.
- Record lessons where future changes will encounter them.
- A changelog is not a design explanation.
- Searchable knowledge beats private recollection.
- Teach the model behind the commands.

### Learn Deliberately

- Learn from bugs without blaming people.
- Ask what made the mistake easy.
- Read code outside your comfort zone.
- Practise tools before needing them urgently.
- Explain a concept to test your understanding.
- Revisit assumptions after new evidence.
- A failed approach can still produce useful knowledge.
- Seek feedback on reasoning, not just output.
- Keep curiosity after expertise.
- Learning needs protected time.

### Choose Better Tools

- Tools should shorten the feedback loop.
- Automation cannot replace understanding.
- Generated code still needs review.
- AI suggestions are proposals, not authority.
- Check licences before using generated dependencies.
- Don't paste secrets into external tools.
- Verify claims against the actual codebase.
- A formatter should settle formatting.
- Tool adoption needs a maintenance plan.
- Retire tools that add more friction than value.

### Engineering Stewardship

- Leave the code easier to change.
- Share ownership before leaving.
- Make the team less dependent on your memory.
- Protect the next person's debugging time.
- Sustainable pace supports sustained quality.
- Help juniors build judgement.
- Don't confuse heroics with healthy engineering.
- Keep promises visible.
- Finish the work, including the cleanup.
- Leave fewer surprises than you found.
