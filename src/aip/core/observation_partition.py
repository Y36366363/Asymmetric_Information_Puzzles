"""Compare observation equivalence relations on an externally enumerated domain."""
from collections import Counter
from collections.abc import Hashable, Iterable
from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class Decision:
    history: Hashable
    player: int
    actions: tuple[Hashable, ...]
    observation: Hashable


@dataclass(frozen=True, slots=True)
class PartitionAudit:
    decisions: int
    reference_classes: int
    candidate_classes: int
    reference_same_pairs: int
    reference_distinct_pairs: int
    split_pairs: int
    merge_pairs: int
    split_witness: tuple[Hashable, Hashable] | None
    merge_witness: tuple[Hashable, Hashable] | None

    @property
    def equivalent(self) -> bool:
        return self.split_pairs == self.merge_pairs == 0


def _index(rows: Iterable[Decision]) -> dict[Hashable, Decision]:
    indexed = {}
    menus = {}
    for row in rows:
        if row.history in indexed:
            raise ValueError("duplicate decision history")
        if type(row.player) is not int or row.player < 0:
            raise ValueError("invalid actor")
        actions = frozenset(row.actions)
        if not actions or len(actions) != len(row.actions):
            raise ValueError("invalid legal actions")
        if menus.setdefault((row.player, row.observation), actions) != actions:
            raise ValueError("inconsistent legal actions within a class")
        indexed[row.history] = row
    return indexed


def compare_partitions(
    histories: Iterable[Hashable], reference: Iterable[Decision], candidate: Iterable[Decision]
) -> PartitionAudit:
    """Count unordered pairs in linear expected time, without a quadratic pair list.

    Histories must be supplied independently of the two projections. The caller
    owns complete enumeration and the common transition/payoff semantics.
    """
    domain = tuple(histories)
    expected = set(domain)
    if not domain or len(expected) != len(domain):
        raise ValueError("empty or duplicate history domain")
    ref, alt = _index(reference), _index(candidate)
    if ref.keys() != expected or alt.keys() != expected:
        raise ValueError("decision history domain mismatch")

    actors, groups, labels, joint = Counter(), Counter(), Counter(), Counter()
    first_ref, first_alt = {}, {}
    split = merge = None
    for h in domain:
        a, b = ref[h], alt[h]
        if a.player != b.player or frozenset(a.actions) != frozenset(b.actions):
            raise ValueError("actor or legal actions differ between projections")
        left, right = (a.player, a.observation), (b.player, b.observation)
        actors[a.player] += 1
        groups[left] += 1
        labels[right] += 1
        joint[left, right] += 1
        i, j = first_ref.setdefault(left, h), first_alt.setdefault(right, h)
        if split is None and alt[i].observation != b.observation:
            split = (i, h)
        if merge is None and ref[j].observation != a.observation:
            merge = (j, h)

    def pairs(counts):
        return sum(n * (n - 1) // 2 for n in counts.values())

    same, common = pairs(groups), pairs(joint)
    return PartitionAudit(
        len(domain), len(groups), len(labels), same, pairs(actors) - same,
        same - common, pairs(labels) - common, split, merge,
    )
