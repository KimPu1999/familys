# Phase 18 verification

The museum layer uses canonical member, biography, media, memory, milestone, and journal references. Museum-specific artifact, document, provenance, rights, collection, exhibition, place, and comparison models are typed separately.

The current fictional archive includes one explicit historical-photograph artifact derived from an existing published gallery record. Documents, provenance, collections, exhibitions, historical places, and comparisons remain empty until authorized records are supplied; the UI shows safe empty states rather than invented history.

Run `npm run audit:museum` for structural validation. Browser viewer controls, real print dialogs, PDF pagination, rights review, screen-reader verification, and human publication approval remain separate release gates.
