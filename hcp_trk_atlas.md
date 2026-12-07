# Population-Probability Atlas and Tract-to-Region Connectome (Yeh, 2022)

![image](https://user-images.githubusercontent.com/275569/178081487-f53cb1d9-9843-4b27-a63a-f9e4f7cea2ba.png)

> Citation: Yeh, FC. Population-based tract-to-region connectome of the human brain and its hierarchical topology. Nat Commun 13, 4933 (2022). https://doi.org/10.1038/s41467-022-32595-4

> License: [Creative Commons Attribution-ShareAlike 4.0 International License](http://creativecommons.org/licenses/by-sa/4.0/).

The population-based tractography atlases and associated tract-to-region connectome were constructed using [HCP young adult](/hcp_ya.html) data. 

## Download

| Data | Format  | Note    |
|----|-----|-----|
| [HCP-1065 probabilistic tract atlas (volume)](https://github.com/data-others/atlas/releases/download/hcp1065/hcp1065_prob_coverage_nifti.zip) | NIFTI | The voxel probability of tracts. This probabilistic tractography atlas was aggregated from 1065 subject's tractogram in the ICBM 2009a Nonlinear Asymmetric space. Automatic fiber tracking and augmented fiber tracking (Yeh 2020) were used to map white matter pathways in HCP young adult subjects. These NIFTI volumes record the population probability of each white matter tract aggregated from the tractography of 1065 subjects. |
| [HCP-1065 probabilistic tract atlas figures](https://github.com/data-others/atlas/releases/download/hcp1065/hcp1065_prob_coverage_jpg.zip) | TIF | The voxel probability of tracts|
| [Tract-to-region connectome (HCP-MMP parcellation)](https://github.com/data-others/atlas/releases/download/hcp1065/tract_to_region_connectome_MMP.xlsx) | Excel | Tract-to-region connectome was derived using HCP-MMP parcellations.
| [Tract-to-region connectome (Brodmann and Kleist parcellation)](https://github.com/data-others/atlas/releases/download/hcp1065/tract_to_region_connectome_BM_KL.xlsx) | Excel | Tract-to-region connectome was derived using Brodmann and Kleist parcellations.
| [Scripts](https://static-content.springer.com/esm/art%3A10.1038%2Fs41467-022-32595-4/MediaObjects/41467_2022_32595_MOESM4_ESM.zip) |  |  Scripts to generate figures in the Yeh Nat. Comm. 2022 paper |
| [Abbreviations](https://github.com/data-others/atlas/releases/download/hcp1065/abbreviation2.xlsx) | Excel | |  
| [1065 subjects tracts in NIFTI files](https://github.com/data-others/atlas/releases/download/hcp1065/1065_subject_tract_in_nifti.zip) | ZIP (.nii.gz) | |  

# HCP1065 Population-Averaged Tractography Atlas (Yeh, 2022)

<img src="https://user-images.githubusercontent.com/275569/149355373-399832bb-7a83-486d-ba89-71910a0af9df.png" width="400">

> Citation: Yeh, FC. Population-based tract-to-region connectome of the human brain and its hierarchical topology. Nat Commun 13, 4933 (2022). https://doi.org/10.1038/s41467-022-32595-4

> License: [Creative Commons Attribution-ShareAlike 4.0 International License](http://creativecommons.org/licenses/by-sa/4.0/).

The data are derived from imaging data of the Human Connectome Project. Using them requires additional [acknowledgment](https://www.humanconnectome.org/study/hcp-young-adult/document/wu-minn-hcp-consortium-open-access-data-use-terms).

The HCP1065 tractography atlas is an updated version of the previous HCP842 (Yeh 2018) to the [ICBM 2009a Nonlinear Asymmetric space](https://www.bic.mni.mcgill.ca/ServicesAtlases/ICBM152NLin2009). 

The HCP1065 Yeh 2022 atlas further provides subcomponents for the cingulum, SLF, corticopontine track, corticostriatal track, and corticothalamic track (renamed as thalamic radiation). 

## Download

| Data | Format  | Note    |
|----|-----|-----|
| [HCP1065 Population-averaged tractography atlas (streamlines)](https://github.com/data-others/atlas/releases/download/hcp1065/hcp1065_avg_tracts_tt.zip) | TT | To view these tract files, please download the HCP-1065 template fib file and open it in DSI Studio at [Step T3 Fiber Tracking]. The *.tt.gz files can be loaded using [Tracts][Open Tracts]. The ICBM152 images can be loaded using [Edit][Insert T1W/T2W].|
| [HCP1065 Population-averaged tractography atlas (streamlines)](https://github.com/data-others/atlas/releases/download/hcp1065/hcp1065_avg_tracts_trk.zip) | TRK | |
| [HCP1065 Population-averaged tractography atlas (volume)](https://github.com/data-others/atlas/releases/download/hcp1065/hcp1065_avg_tracts_nifti.zip) | NIFTI | |
| [Tract Abbreviations](https://github.com/data-others/atlas/releases/download/hcp1065/abbreviation.xlsx) | Excel | |

# HCP842 Population-Averaged Tractography Atlas (Yeh, 2018) 

<img src="https://user-images.githubusercontent.com/275569/149355618-5299fdf9-3d6e-4cfc-a434-96794f838052.png" width="400">

> Citation: [Yeh FC, Panesar S, Fernandes D, Meola A, Yoshino M, Fernandez-Miranda JC, Vettel JM, Verstynen T. Population-averaged atlas of the macroscale human structural connectome and its network topology. Neuroimage. 2018 Sep 1;178:57-68.](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6921501/)(original data)

> License: [Creative Commons Attribution-ShareAlike 4.0 International License](http://creativecommons.org/licenses/by-sa/4.0/).

The data are derived from imaging data of the Human Connectome Project. Using them requires additional [acknowledgment](https://www.humanconnectome.org/study/hcp-young-adult/document/wu-minn-hcp-consortium-open-access-data-use-terms).

The HCP842 tractography atlas uses [FSL's FA map](https://fsl.fmrib.ox.ac.uk/fsl/fslwiki/Atlases), which averaged from 58 FA images in the MNI152 coordinate. 

## Download

| Data | Format  | Note    |
|----|-----|-----|
| [HCP1065 Population-averaged tractography atlas (streamline, supersedes HCP842)](https://github.com/data-others/atlas/releases/download/hcp1065/hcp1065_avg_tracts_trk.zip) | TRK | Superseded by HCP1065 on Fiber Data Hub |
| [HCP842 Population-averaged tractography atlas (volume)](https://zenodo.org/record/3627772#.Xi0q02hKiUk) | NIFTI | |
| [HCP1065 Population-averaged tractography atlas (figures, supersedes HCP842)](https://github.com/data-others/atlas/releases/download/hcp1065/hcp1065_prob_coverage_jpg.zip) | JPG | Superseded by HCP1065 on Fiber Data Hub |
| [HCP1065 Tract-to-region connectome (EXCEL, supersedes HCP842)](https://github.com/data-others/atlas/releases/download/hcp1065/tract_to_region_connectome.xlsx) | Excel | Superseded by HCP1065 on Fiber Data Hub |
| [HCP842 Abbreviations (PMC article)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6921501/) / [HCP1065 Abbreviations](https://github.com/data-others/atlas/releases/download/hcp1065/abbreviation.xlsx) | PMC / Excel | |

